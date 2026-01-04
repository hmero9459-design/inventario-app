 Sistema de Gestión de Inventario

Universidad Técnica de Manabí
Carrera: Tecnologías de la Información
Asignatura: Desarrollo de Sistemas Informáticos
Unidad 4: Desarrollo de sistemas y uso de bases de datos

 Descripción del proyecto

Este proyecto consiste en el desarrollo de una aplicación web fullstack para la gestión de inventario, la cual permite administrar productos e insumos de una empresa mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar), autenticación de usuarios y control de stock.

La aplicación está dividida en frontend y backend, con persistencia de datos en una base de datos MySQL, cumpliendo con buenas prácticas de desarrollo web y una estructura modular.

 Objetivo

Diseñar y desarrollar una aplicación web completa para la gestión de inventario que permita registrar, actualizar, consultar y eliminar productos, aplicando principios de desarrollo web fullstack, persistencia de datos y diseño responsivo.

 Funcionalidades principales

Autenticación de usuarios (Login con JWT)

Gestión de productos (CRUD)

Gestión de categorías

Control de stock

Historial de movimientos (entradas y salidas)

Protección de rutas mediante token

Interfaz web moderna y responsiva

🛠️ Tecnologías utilizadas
Backend

Node.js

Express.js

MySQL

JWT (JSON Web Token)

dotenv

nodemon

Frontend

React

Bootstrap 5

Axios

React Router DOM

📁 Estructura del proyecto
inventario-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── config/
│   │   └── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── db/
│   └── inventario.sql
│
├── docs/
│   └── Documentacion_Sistema_Inventario.pdf
│
└── README.md

 Base de datos

Gestor: MySQL

Tablas principales:

users

categories

products

stock_movements

La base de datos permite almacenar usuarios, productos, categorías y el historial de entradas y salidas de inventario.

 Instrucciones de ejecución
1️ Clonar el repositorio
git clone https://github.com/TU_USUARIO/inventario-app.git
cd inventario-app

2️ Configurar el Backend
cd backend
npm install


Crear un archivo .env con la configuración de la base de datos:

PORT=4000
DB_HOST=localhost
DB_USER=inventario_user
DB_PASSWORD=********
DB_NAME=inventario_app
JWT_SECRET=mi_secreto


Ejecutar el backend:

npm run dev

3️ Configurar el Frontend
cd ../frontend
npm install
npm run dev


Acceder desde el navegador:

http://localhost:5173

 Autenticación

El sistema utiliza JWT para proteger rutas sensibles.
El token se genera al iniciar sesión y se almacena en el navegador mediante localStorage.

 Evidencias

El proyecto cuenta con capturas de:

Ejecución del backend

Aplicación en funcionamiento

Gestión de productos

Historial de movimientos

Pruebas de endpoints protegidos

Diagrama Entidad-Relación (ER)

 Documentación

La documentación completa del sistema se encuentra en el archivo PDF incluido en la carpeta docs/, cumpliendo con el formato solicitado por la Universidad Técnica de Manabí.

👥 Autor

Mero Guerrero Hector Enrique 



Revisar si algo sobra o falta para un 10/10
