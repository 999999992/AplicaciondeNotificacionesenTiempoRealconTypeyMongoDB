# Aplicacion de Notificaciones en Tiempo Real con TypeORM y MongoDB
Este proyecto implementa un Backend robusto basado en Node.JS y Express para el uso de la gestion de usuarios con la principal caracteristica de usta Socket.IO para emitir notificaciones en tiempo real a los clientes conectados cada vez que ocurre una accion CRUD en la base de datos.

La arquitectura consiste en seguir un patron de diseño y utiliza TypeORM con MongoDB para la persistencia de datos.

# 🌟 Características Principales
API RESTful: Gestión completa de usuarios (registro, login, obtención y eliminación).

Tiempo Real: Implementación de Socket.IO para el manejo de usuarios conectados y el envío de notificaciones directas. El backend notifica al frontend sobre eventos críticos (nuevo usuario, inicio de sesión, eliminación).

Base de Datos: Persistencia de datos mediante TypeORM con MongoDB.

Autenticación: Usa JSON Web Tokens (JWT) y Passport.js para proteger las rutas.

Validación de Datos: Utiliza Joi para asegurar la integridad de los datos de entrada (DTOs).

Frontend Estático: Sirve una interfaz de usuario básica (index.html) para probar la funcionalidad de registro y las notificaciones en tiempo real.

# 🚀 Tecnologías Utilizadas

Node.js / Express: Servidor web principal.

Socket.IO: Comunicación bidireccional en tiempo real.

TypeORM: ORM para la interacción con la base de datos.

MongoDB: Base de datos NoSQL para el almacenamiento de usuarios.

Joi: Esquemas de validación de datos (DTOs).

Passport-JWT: Estrategia de autenticación con JSON Web Tokens.

bcryptjs: Hasheo de contraseñas.

dotenv: Gestión de variables de entorno.

# 📂 Estructura del Proyecto (Archivos Clave) 

El proyecto se organiza de la siguiente manera, con énfasis en los archivos clave para la gestión de la API y el tiempo real:

index.js -> Punto de entrada: Inicializa el servidor HTTP, configura Socket.IO, conecta la DB y arranca la aplicación.

app.js -> Aplicación Express: Configura middleware (CORS, JSON, Passport), monta las rutas (/api/users) y sirve el frontend estático desde client/.

socket.gateway.js: Lógica de Socket.IO. Gestiona la lista de usuarios en línea, la conexión, desconexión y el envío de notificaciones directas (send_notification).

typeorm.provider.js: Configuración de la DB. Define la conexión a MongoDB a través de TypeORM y expone la inicialización de la conexión.

user.entity.js: Esquema de Usuario (TypeORM). Define la estructura del documento User en MongoDB (username, email, password, isOnline).

user.controller.js: Controlador REST. Contiene la lógica principal de la API: register (con hasheo de contraseña y emisión de Socket.IO), login (con generación de JWT), getAllUsers y deleteUser (también emite evento de Socket.IO).

user.route.js: Rutas de Usuario. Define los endpoints HTTP para /api/users: POST /register, POST /login, GET / y DELETE /:id (protegida con authMiddleware).

user.create.dto.js: DTO de Creación. Esquema de validación Joi para la data de registro (username, email, password).

user.update.dto.js: DTO de Actualización. Esquema de validación Joi opcional para la data de actualización de un usuario.

client/index.html -> Frontend de Prueba. Contiene el HTML, CSS y JavaScript para conectar a Socket.IO, probar el registro de usuarios a través de la API, y escuchar las notificaciones en tiempo real del backend (user_registered, user_logged_in, etc.).

# ⚙️ Configuración e Instalación
- Node.JS -> Version LTS recomendada
- MongoDB -> Tiene que estar corriendo localmente o a traves de una URL.

# Ejecución

Iniciar el servidor en modo desarrollo (con nodemon para reinicio automático) o en modo producción.

Para usarlo en Modo de Desarrollo -> npm run dev

Si lo queres usar en el Modo de Producción -> npm start

El servidor se iniciará y se conecta a la base de datos, y Socket.IO estará escuchando en el puerto especificado (por defecto, 3000).

# 🖥️ Funcionalidad Detallada de Archivos

Módulo de Usuarios (API REST)

user.route.js: Define los endpoints de la API de usuarios. Utiliza validateDto para validar el cuerpo de la petición antes de pasar el control al controlador.

POST /api/users/register: Valida con CreateUserDto y registra un nuevo usuario.

POST /api/users/login: Autentica al usuario y devuelve un token JWT.

GET /api/users: Obtiene la lista de todos los usuarios (los datos de la contraseña son omitidos).

DELETE /api/users/:id: Requiere autenticación (authMiddleware) para eliminar un usuario por su ID.
--------------------------------------------------------------------------------------------------------

user.create.dto.js / user.update.dto.js: Estos archivos definen los Data Transfer Objects (DTOs) usando la librería Joi.
Asegura que los datos enviados a las rutas de registro y actualización cumplen con los requisitos mínimos (ej: password mínimo 6 caracteres, email válido, username entre 3 y 30 caracteres).

user.controller.js: Implementa la lógica de negocio para las rutas de usuario, interactuando directamente con TypeORM (repositorio de UserEntity).

Integración con Socket.IO: Este controlador tiene una función setSocketIO que le permite acceder a la instancia global de Socket.IO (io).

Después de registrar un nuevo usuario exitosamente, emite un evento user_registered a todos los clientes conectados.

Tras un login exitoso, emite un evento user_logged_in.

Al eliminar un usuario, emite un evento user_deleted.

# Componentes de Tiempo Real y Frontend

socket.gateway.js (Gestión de Sockets): Maneja la lógica pura de la conexión de sockets. Es el punto donde los clientes se registran (register(userId)) para que el backend sepa a qué socketId enviar notificaciones dirigidas.

onlineUsers: Array para mapear userId con socketId.

Envío de Notificaciones: El evento send_notification usa el receiverId para encontrar el socket específico y usar io.to(socketId).emit('receive_notification', message) para el envío directo.

# client/index.html (Frontend de Prueba)

Este archivo es una interfaz básica de un solo archivo (HTML/CSS/JS) diseñada para demostrar la conectividad en tiempo real:

Conexión Socket: Se conecta al servidor backend usando socket = io('http://localhost:3000').

Registro REST: Contiene un formulario para enviar peticiones POST a /api/users/register.

Manejo de Eventos Globales: Escucha los eventos de Socket.IO que el controlador de usuario emite (user_registered, user_logged_in, user_deleted) y usa la función mostrarNotificacion para alertar al usuario en tiempo real sobre la actividad del sistema.

# DIAGRMAS DE CLASES DE CASOS DE USO, DE SECUENCIA Y MODELO ENTIDAD RELACION
<img width="1631" height="973" alt="ZLHDRzf04BqZyHz6kSIMKf9MFN6eKapQK9KG6K8lbQgDFKasDRlEVhZmatheeUfFu8zrPeq1awWg4k3TVJFpvitpdbidZFEBejjnqXK87mh_g257IF5UMcV2yutrmaWDAxZIJjx9J6Ho_KTrEzsEo9msa1GIbKCG5f9kfwIKCfEbK0wEfCfnsNjmY-" src="https://github.com/user-attachments/assets/02cfb9e0-86f1-4759-b648-b714d26d64ff" />
<img width="1048" height="956" alt="ZLN1Rjim3BqRy3_mDWTBqhin5CsQO6YnmaMIReTX1zLYNQsAv4fokgpeL_KJzcEZB2Tsd0JO9OZ9zqZnFPc-i8uPLwra73dX9C9KiCAm5GEES2cPHHj7SVG1HYEOAISuusXX0vyfuo5JvhIbP1pb1BPmPz5udDl0Qnm1V0J1KyZkVs7khdY8L8" src="https://github.com/user-attachments/assets/0b0220ee-d833-4062-97f4-5edbc2f83c1d" />

<img width="2322" height="496" alt="Untitled diagram-2025-10-28-023816" src="https://github.com/user-attachments/assets/e6813876-8888-43ce-9c36-b933f1a354d4" />

<img width="1053" height="747" alt="Untitled diagram-2025-10-28-145806" src="https://github.com/user-attachments/assets/6b2a25b8-2cf9-4ff9-8609-8a0887dfca27" />

