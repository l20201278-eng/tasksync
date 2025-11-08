import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model'; // Importa la interfaz

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  private socket: Socket;
  private readonly SOCKET_URL = 'http://localhost:3000'; // URL de tu backend

  constructor() {
    // 1. Inicializa la conexión con el servidor Socket.IO
    this.socket = io(this.SOCKET_URL);

    this.socket.on('connect', () => {
      console.log('Socket.IO conectado al servidor.');
    });

    this.socket.on('disconnect', () => {
      console.warn('Socket.IO desconectado.');
    });
  }

  /**
   * 2. Método genérico para escuchar eventos del servidor.
   * @param eventName El nombre del evento (ej: 'taskAdded', 'taskUpdated', 'taskDeleted').
   * @returns Un Observable que emite los datos del evento.
   */
  public listen(eventName: string): Observable<any> {
    return new Observable((subscriber) => {
      this.socket.on(eventName, (data) => {
        subscriber.next(data);
      });

      // Lógica de limpieza al desuscribirse
      return () => {
        this.socket.off(eventName);
      };
    });
  }
}