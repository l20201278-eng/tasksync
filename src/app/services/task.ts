import { Injectable } from '@angular/core';
import axios, { AxiosInstance } from 'axios';
import { Task } from '../models/task.model'; // Importa la interfaz

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly API_URL = 'http://localhost:3000/tasks';
  private http: AxiosInstance; // Instancia de Axios

  constructor() {
    // 1. Configura la instancia de Axios
    this.http = axios.create({
      baseURL: 'http://localhost:3000',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // --- Operaciones CRUD (Axios) ---

  /** GET /tasks: Obtener todas las tareas */
  public async getTasks(): Promise<Task[]> {
    try {
      const response = await this.http.get<Task[]>('/tasks');
      return response.data;
    } catch (error) {
      console.error('Error al obtener tareas:', error);
      return []; // Devuelve un array vacío en caso de error
    }
  }

  /** POST /tasks: Crear una nueva tarea */
  public async addTask(title: string): Promise<Task | null> {
    try {
      const newTask = { title, completed: false };
      const response = await this.http.post<Task>('/tasks', newTask);
      return response.data; // El backend devuelve la tarea con su ID
    } catch (error) {
      console.error('Error al agregar tarea:', error);
      return null;
    }
  }

  /** PUT /tasks/:id: Actualizar una tarea */
  public async updateTask(task: Task): Promise<Task | null> {
    try {
      const response = await this.http.put<Task>(`${this.API_URL}/${task.id}`, task);
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar tarea con ID ${task.id}:`, error);
      return null;
    }
  }

  /** DELETE /tasks/:id: Eliminar una tarea */
  public async deleteTask(id: number): Promise<boolean> {
    try {
      await this.http.delete(`${this.API_URL}/${id}`);
      return true;
    } catch (error) {
      console.error(`Error al eliminar tarea con ID ${id}:`, error);
      return false;
    }
  }
}