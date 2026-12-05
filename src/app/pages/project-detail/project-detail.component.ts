import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '@shared/components/breadcrumb/breadcrumb.component';
import { ModalAssignUserComponent } from 'app/pages/modal-assign-user/modal-assign-user.component';
import { ProjectService } from 'app/services/projects/project.service';

@Component({
  selector: 'app-project-detail',
  imports: [
    BreadcrumbComponent,
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatTableModule,
    MatTooltipModule
  ],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss'
})
export class ProjectDetailComponent implements OnInit {

  displayedColumns: string[] = ['nombre', 'email', 'action'];

  // signal: cuando cambia su valor, Angular vuelve a dibujar la pantalla
  project = signal<any>(null);

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;

  private readonly projectId: number;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly projectService: ProjectService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar
  ) {
    // El id viene en la dirección: /page/projects/5
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.getProject();
  }

  getProject(): void {
    this.projectService.getProjectById(this.projectId).subscribe({
      next: (response) => {
        this.project.set(response.proyect);
        this.dataSource.data = response.proyect.usuarios;
      },
      error: (error) => this.showError(error, 'Error al cargar el proyecto')
    });
  }

  openModalAssignUser(): void {
    const dialogRef = this.dialog.open(ModalAssignUserComponent, {
      minWidth: '300px',
      width: '500px',
      disableClose: true,
      data: { projectId: this.projectId, assignedUsers: this.dataSource.data }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getProject();
      }
    });
  }

  removeUser(userId: number): void {
    this.projectService.removeUser(this.projectId, userId).subscribe({
      next: (response) => {
        this.snackBar.open(response.result.message, 'Cerrar', { duration: 5000 });
        this.getProject();
      },
      error: (error) => this.showError(error, 'Error al retirar el usuario')
    });
  }

  private showError(error: any, defaultMessage: string): void {
    this.snackBar.open(error.error?.message || defaultMessage, 'Cerrar', { duration: 5000 });
  }
}
