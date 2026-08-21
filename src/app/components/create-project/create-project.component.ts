import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.css']
})
export class CreateProjectComponent {

  project: Project = {
    projectName: '',
    productOwnerId: 1,
    startDate: '',
    endDate: ''
  };

  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean = false;

  constructor(
    private projectService: ProjectService,
    private router: Router
  ) {}

  createProject(): void {

    this.errorMessage = '';
    this.successMessage = '';

    // Validation
    if (!this.project.projectName.trim()) {
      this.errorMessage = 'Project name is required.';
      return;
    }

    if (!this.project.productOwnerId) {
      this.errorMessage = 'Product owner ID is required.';
      return;
    }

    if (!this.project.startDate) {
      this.errorMessage = 'Start date is required.';
      return;
    }

    if (!this.project.endDate) {
      this.errorMessage = 'End date is required.';
      return;
    }

    if (this.project.endDate < this.project.startDate) {
      this.errorMessage =
        'End date cannot be before start date.';
      return;
    }

    this.loading = true;

    this.projectService
      .createProject(this.project)
      .subscribe({

        next: (createdProject: Project) => {

          this.loading = false;

          this.successMessage =
            'Project created successfully.';

          console.log(
            'Created project:',
            createdProject
          );

          // Clear form
          this.project = {
            projectName: '',
            productOwnerId: 1,
            startDate: '',
            endDate: ''
          };
        },

        error: (error: any) => {

          this.loading = false;

          console.error(
            'Failed to create project:',
            error
          );

          this.errorMessage =
            'Failed to create project.';
        }
      });
  }

  goBack(): void {
    this.router.navigate(['/owner-dashboard']);
  }
}