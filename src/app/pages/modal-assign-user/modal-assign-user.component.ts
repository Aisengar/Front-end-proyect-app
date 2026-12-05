import { Component, Inject, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProjectService } from 'app/services/projects/project.service';
import { UsersService } from 'app/services/users/users.service';

@Component({
  selector: 'app-modal-assign-user',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './modal-assign-user.component.html',
  styleUrl: './modal-assign-user.component.scss'
})
export class ModalAssignUserComponent implements OnInit {

  availableUsers = signal<any[]>([]);
  isLoading = signal(true);

  userControl = new FormControl<number | null>(null, Validators.required);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { projectId: number, assignedUsers: any[] },
    private readonly projectService: ProjectService,
    private readonly usersService: UsersService,
    private readonly dialogRef: MatDialogRef<ModalAssignUserComponent>,
    private readonly snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.getAvailableUsers();
  }

  // Mis usuarios, menos los que ya están en el proyecto
  private getAvailableUsers(): void {
    this.usersService.getAllUserByAdministrator().subscribe({
      next: (response) => {
        const assignedIds = this.data.assignedUsers.map((user) => user.id);
        this.availableUsers.set(response.users.filter((user: any) => !assignedIds.includes(user.id)));
        this.isLoading.set(false);
      },
      error: (error) => {
        this.isLoading.set(false);
        // El backend responde 404 cuando el administrador no tiene usuarios
        if (error.status !== 404) {
          this.showError(error, 'Error al cargar los usuarios');
        }
      }
    });
  }

  onSubmit(): void {
    const userId = this.userControl.value;
    if (!userId) {
      return;
    }

    this.projectService.assignUser(this.data.projectId, userId).subscribe({
      next: (response) => {
        this.snackBar.open(response.message, 'Cerrar', { duration: 5000 });
        this.dialogRef.close(true);
      },
      error: (error) => this.showError(error, 'Error al asignar el usuario')
    });
  }

  private showError(error: any, defaultMessage: string): void {
    this.snackBar.open(error.error?.message || defaultMessage, 'Cerrar', { duration: 5000 });
  }
}
