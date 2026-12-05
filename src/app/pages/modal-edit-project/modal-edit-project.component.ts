import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProjectService } from 'app/services/projects/project.service';

@Component({
  selector: 'app-modal-edit-project',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './modal-edit-project.component.html',
  styleUrl: './modal-edit-project.component.scss',
})
export class ModalEditProjectComponent {
  formEditProject: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data:any,
    private readonly formBuilder: FormBuilder,
    private readonly projectService: ProjectService,
    private readonly dialogRef: MatDialogRef<ModalEditProjectComponent>,
    private readonly snackBar: MatSnackBar
  ) {
    this.formEditProject = this.formBuilder.group({
      nombre: [this.data.project.nombre, [Validators.required,Validators.maxLength(50)]],
      descripcion: [this.data.project.descripcion, [Validators.required,Validators.maxLength(150)]]
    });
    
  }

  onSubmit(): void {
    if (this.formEditProject.invalid) {
      return;
    }

    this.projectService.updateProject(this.data.project.id, this.formEditProject.value).subscribe({
      next: (response) => {
        this.snackBar.open(response.message, 'Cerrar', { duration: 5000 });
        this.dialogRef.close(true);
      },
      error: (error) => {
        const errorMessage = error.error?.message || 'Error al actualizar el proyecto';
        this.snackBar.open(errorMessage, 'Cerrar', { duration: 5000 });
      }
    });
  }
}