import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProjectService } from 'app/services/projects/project.service';

@Component({
  selector: 'app-modal-create-project',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './modal-create-project.component.html',
  styleUrl: './modal-create-project.component.scss',
})
export class ModalCreateProjectComponent {
  formCreateProject: FormGroup;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly projectService: ProjectService,
    private readonly dialogRef: MatDialogRef<ModalCreateProjectComponent>,
    private readonly snackBar: MatSnackBar
  ) {
    this.formCreateProject = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      descripcion: ['', [Validators.required,Validators.maxLength(150)]]
    });
  }

  onSubmit(): void {
    if (this.formCreateProject.invalid) {
      return;
    }

    this.projectService.createProject(this.formCreateProject.value).subscribe({
      next: (response) => {
        this.snackBar.open(response.message, 'Cerrar', { duration: 5000 });
        this.dialogRef.close(true);
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Error al crear el proyecto';
        this.snackBar.open(errorMessage, 'Cerrar', { duration: 5000 });
      }
    });
  }
}