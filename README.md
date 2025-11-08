# 🚀 TaskSync - Aplicación de Tareas Colaborativa (Angular & Node.js)

Este proyecto implementa una solución full-stack para la gestión de tareas, utilizando **Angular** en el frontend (con componentes Standalone) y **Node.js/Express** en el backend. Destaca el uso de **Axios** para las peticiones HTTP y **Socket.IO** para la comunicación en tiempo real.

---

## 🛠️ Tecnologías Implementadas

| Componente | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Frontend** | Angular | Framework principal con arquitectura basada en componentes **Standalone**. |
| **Peticiones HTTP** | Axios | Librería para realizar las peticiones CRUD (GET, POST, PUT, DELETE) al backend, reemplazando el HttpClient nativo de Angular. |
| **Tiempo Real** | Socket.IO | Implementado en `TaskService` y `SocketService` para notificar a todos los clientes conectados sobre cambios en las tareas (creación, actualización o eliminación) sin necesidad de recargar la página. |
| **Backend** | Node.js / Express | Servidor RESTful simple que gestiona la lógica y el almacenamiento de datos (usando `data.json` como base de datos simulada). |

---

## 📦 Estructura del Proyecto

El proyecto se divide en dos entornos principales:

* **`tasksync/`**: Contiene la aplicación de Angular (Frontend).
* **`server/`**: Contiene el servidor de Node.js/Express (Backend).

### Archivos Clave del Frontend

* `src/app/app.ts`: Componente raíz y configuración de los componentes Standalone.
* `src/app/components/task-list/task-list.ts`: Componente que consume los servicios de Tarea y Socket para mostrar y actualizar la lista en tiempo real.
* `src/app/components/task-form/task-form.ts`: Componente que utiliza Axios para enviar nuevas tareas al servidor.
* `src/app/services/task.ts`: Servicio encargado de la comunicación REST (Axios).
* `src/app/services/socket.ts`: Servicio encargado de la comunicación en tiempo real (Socket.IO).

---

## ⚙️ Instrucciones de Instalación y Ejecución

Para iniciar la aplicación, es necesario ejecutar el backend y el frontend por separado.

### 1. Iniciar el Backend (Servidor Node.js)

1.  Abre una terminal y navega al directorio del servidor:
    ```bash
    cd server
    ```
2.  Instala las dependencias del servidor (si no lo has hecho):
    ```bash
    npm install
    ```
3.  Inicia el servidor:
    ```bash
    node server.js
    ```
    *(El servidor debe indicar que está escuchando en el puerto 3000.)*

### 2. Iniciar el Frontend (Aplicación Angular)

1.  Abre una **segunda** terminal y navega al directorio raíz de Angular:
    ```bash
    cd tasksync
    ```
2.  Instala las dependencias de Angular (si no lo has hecho):
    ```bash
    npm install
    ```
3.  Inicia la aplicación Angular:
    ```bash
    ng serve --open
    ```
    *(La aplicación se abrirá automáticamente en tu navegador en **`http://localhost:4200`**.)*