// src/app/app.ts

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

// 🎯 CORRECCIÓN FINAL: Usando los nombres de archivo cortos (task-list y task-form)
import { TaskListComponent } from './components/task-list/task-list'; 
import { TaskFormComponent } from './components/task-form/task-form'; 

@Component({
  selector: 'app-root',
  standalone: true, 
  
  // DECLARACIÓN DE DEPENDENCIAS (Resuelve el error "is not a known element")
  imports: [
    RouterOutlet,
    FormsModule,           
    TaskListComponent,     
    TaskFormComponent      
  ],
  // 🎯 CORRECCIÓN: Usar el nombre de archivo existente (app.html)
  templateUrl: './app.html', 
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TaskSync-App');
}