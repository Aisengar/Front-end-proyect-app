import { Component, OnInit, ViewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BreadcrumbComponent } from '@shared/components/breadcrumb/breadcrumb.component';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { UsersService } from 'app/services/users/users.service';
import { ProjectService } from 'app/services/projects/project.service';
import { ModalCreateProjectComponent } from 'app/pages/modal-create-project/modal-create-project.component';
import { ModalEditProjectComponent } from 'app/pages/modal-edit-project/modal-edit-project.component';

@Component({
  selector: 'app-projects',
  imports: [
    BreadcrumbComponent,
    DatePipe,
    RouterLink,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatInputModule,
    MatTooltipModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatIconModule,
    MatPaginatorModule,
    MatButtonModule,
    MatTableModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {

  displayedColumns: string[] = [
    'nombre',
    'descripcion',
    'fecha_creacion',
    'administrador',
    'action'
  ];

  breadscrums = [
    {
      title: 'Gestión de proyectos',
      items: [],
      active: 'Datos básicos',
    },
  ];

  // table
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;

  // search
  projectFormSearchFilter!: FormGroup;
  projectList: any[] = [];
  administratorsList: any[] = [];

  isLoading = false;

  projectDefaultFilterSearch: any = {
    nombre: undefined,
    administrador_id: undefined,
  };

  constructor(
    private readonly _formBuilder: FormBuilder,
    private readonly projectService: ProjectService,
    private readonly userService: UsersService,
    private readonly dialogModel: MatDialog,
    private readonly _snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.createProjectFormSearchFilter();
    this.getAllAdministrators();
    this.getAllProjects();
    this.handleProjectFilterChange('nombre', 'nombre');
    this.handleProjectFilterChange('administrador_id', 'administrador_id');
  }

  private createProjectFormSearchFilter() {
    this.projectFormSearchFilter = this._formBuilder.group({
      nombre: [''],
      administrador_id: ['']
    });
  }

  private handleProjectFilterChange(controlName: string, filterKey: string) {
    this.projectFormSearchFilter.controls[controlName].valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe((value: any) => {
      this.projectDefaultFilterSearch[filterKey] = value || undefined;
      this.getAllProjects(this.projectDefaultFilterSearch);
    });
  }

  getAllAdministrators(): void {
    this.userService.getAllAdministrator().subscribe({
      next: (res) => {
        this.administratorsList = res.users;
      },
      error: (err) => console.error(err)
    });
  }

  getAdministratorName(administradorId: number): string {
    const admin = this.administratorsList.find(admin => admin.id === administradorId);
    return admin ? admin.nombre : 'Desconocido';
  }

  getAllProjects(filters?: any): void {
    this.isLoading = true;
    this.projectService.getAllProjects(filters).subscribe({
      next: (response: any) => {
        this.projectList = response.proyects;
        this.dataSource.data = response.proyects;

        this.dataSource.paginator = this.paginator;
        this.isLoading = false;
      },
      error: (err) => {
        console.log("Error al cargar proyectos", err)
        this.isLoading = false;
      }
    });
  }

  openModalCreateProject(): void {
    const dialogRef = this.dialogModel.open(ModalCreateProjectComponent, {
      minWidth: '300px',
      maxWidth: '1000px',
      width: '840px',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getAllProjects();
      }
    });
  }

  openModalUpdateProject(projectInformation: any): void {
    const dialogRef = this.dialogModel.open(ModalEditProjectComponent, {
      minWidth: '300px',
      maxWidth: '1000px',
      width: '840px',
      disableClose: true,
      data: { project: projectInformation }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getAllProjects();
      }
    });
  }

  deleteProject(projectId: number): void {
    this.projectService.deleteProject(projectId).subscribe({
      next: (response) => {
        this._snackBar.open(response.result.message, 'Cerrar', { duration: 5000 });
        this.getAllProjects();
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Error al eliminar el proyecto';
        this._snackBar.open(errorMessage, 'Cerrar', { duration: 5000 });
      }
    });
  }
}