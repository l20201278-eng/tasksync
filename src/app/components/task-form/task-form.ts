import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necesario para [(ngModel)]
import { CommonModule } from '@angular/common'; // Necesario para componentes standalone

// 🎯 RUTA CORREGIDA: Usando el nombre de archivo 'task' (sin .service)
import { TaskService } from '../../services/task'; 
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true, // 🚀 SOLUCIÓN AL ERROR DE IMPORTS EN app.ts
  imports: [FormsModule, CommonModule], // Importa los módulos necesarios
  
  // ✅ Usamos los nombres de archivo HTML/CSS más cortos
  templateUrl: './task-form.html', 
  styleUrls: ['./task-form.css'], 
})
export class TaskFormComponent {
  newTaskTitle: string = '';

  // 1. Inyección: Resuelve el error de inyección
  constructor(private taskService: TaskService) {} 

  async addTask(): Promise<void> {
    if (this.newTaskTitle.trim()) {
      // 2. Llama al servicio (Axios POST)
      const task = await this.taskService.addTask(this.newTaskTitle.trim());
      
      if (task) {
        console.log('Tarea creada. Esperando notificación Socket...');
        this.newTaskTitle = ''; // Limpia el input
      } else {
        // Manejo de errores
      }
    }
  }
}