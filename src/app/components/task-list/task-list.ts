import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para *ngFor y *ngIf
import { Subscription } from 'rxjs';

// 🎯 RUTAS CORREGIDAS: Usando los nombres de archivo 'task' y 'socket' (sin .service)
import { Task } from '../../models/task.model';         
import { TaskService } from '../../services/task';   
import { SocketService } from '../../services/socket'; 

@Component({
  selector: 'app-task-list',
  standalone: true, // ✅ Solución al error de imports en app.ts
  imports: [CommonModule], // ✅ Permite usar *ngFor y *ngIf
  
  // ✅ RUTAS LOCALES CORREGIDAS: Usamos los nombres de archivo cortos
  templateUrl: './task-list.html', 
  styleUrls: ['./task-list.css'], 
})
export class TaskListComponent implements OnInit, OnDestroy {
  tasks: Task[] = [];
  socketSubscriptions: Subscription[] = [];

  constructor(
    // ✅ Inyección: Angular ahora puede resolver estos tipos
    private taskService: TaskService,
    private socketService: SocketService
  ) {}

  async ngOnInit(): Promise<void> {
    // 1. Cargar tareas iniciales
    this.tasks = await this.taskService.getTasks();
    
    // 2. Suscribirse a los eventos de Socket.IO
    this.listenToSocketEvents();
  }
  
  private listenToSocketEvents(): void {
    // Evento: Tarea Agregada
    this.socketSubscriptions.push(
      this.socketService.listen('taskAdded').subscribe((newTask: Task) => {
        if (!this.tasks.find(t => t.id === newTask.id)) {
            this.tasks.push(newTask);
        }
      })
    );

    // Evento: Tarea Actualizada
    this.socketSubscriptions.push(
      this.socketService.listen('taskUpdated').subscribe((updatedTask: Task) => {
        const index = this.tasks.findIndex(t => t.id === updatedTask.id);
        if (index !== -1) {
          this.tasks[index] = updatedTask;
        }
      })
    );

    // Evento: Tarea Eliminada
    this.socketSubscriptions.push(
      this.socketService.listen('taskDeleted').subscribe((deletedId: number) => {
        this.tasks = this.tasks.filter(t => t.id !== deletedId);
      })
    );
  }

  // Marcar tarea como completada/incompleta
  async toggleComplete(task: Task): Promise<void> {
    const updatedTask = { ...task, completed: !task.completed };
    await this.taskService.updateTask(updatedTask);
  }

  // Eliminar tarea
  async deleteTask(id: number): Promise<void> {
    await this.taskService.deleteTask(id);
  }

  // ✅ SOLUCIÓN AL ERROR DE INTERFAZ: Implementación de OnDestroy
  ngOnDestroy(): void {
    this.socketSubscriptions.forEach(sub => sub.unsubscribe());
  }
}