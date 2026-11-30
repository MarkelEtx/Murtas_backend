# Murtas

**Murtas** es una API REST destinada a la gestión de multas dentro de un equipo de rugby. Su objetivo es facilitar la administración de las sanciones económicas de los jugadores, permitiendo registrar multas, gestionar sus diferentes tipos, organizar la información por temporadas y mantener un historial de los movimientos realizados.

El proyecto está desarrollado con **Node.js y Express**, utilizando una arquitectura organizada en capas. Para el almacenamiento de información se combinan dos sistemas de bases de datos: **PostgreSQL**, para los datos relacionales, y **MongoDB**, para almacenar el historial de multas.

La aplicación utiliza Sequelize como ORM para PostgreSQL y Mongoose como ODM para MongoDB. Además, el entorno de ejecución está preparado para Docker y se realizan pruebas automatizadas mediante Vitest.

---

## Índice

1. [Descripción del proyecto](#1-descripción-del-proyecto)
2. [Requisitos del sistema](#2-requisitos-del-sistema)
3. [Tecnologías utilizadas](#3-tecnologías-utilizadas)
4. [Arquitectura y estructura del proyecto](#4-arquitectura-y-estructura-del-proyecto)
5. [Modelo de datos](#5-modelo-de-datos)
6. [Diseño de la API y seguridad](#6-diseño-de-la-api-y-seguridad)
7. [Gestión de errores](#7-gestión-de-errores)
8. [Pruebas automatizadas](#8-pruebas-automatizadas)
9. [Docker, instalación y ejecución](#9-docker-instalación-y-ejecución)
10. [Mejoras futuras](#10-mejoras-futuras)

---

## 1. Descripción del proyecto

### 1.1. Qué problema resuelve

En un equipo de rugby es habitual establecer sanciones económicas para determinadas situaciones o comportamientos que se producen durante los entrenamientos, partidos y actividades del equipo.

La gestión de estas multas puede resultar complicada cuando se realiza manualmente, especialmente a la hora de controlar los importes, consultar las sanciones de cada jugador y mantener un registro de lo sucedido durante las diferentes temporadas.

**Murtas** busca centralizar toda esta información en una única aplicación, facilitando la administración de las multas y permitiendo mantener un seguimiento organizado de las sanciones.

### 1.2. Objetivos principales

- Gestionar la información de las personas y los jugadores del equipo.
- Administrar los diferentes tipos de multas.
- Registrar y gestionar las multas aplicadas a los jugadores.
- Organizar las multas por temporadas.
- Mantener un historial de los movimientos relacionados con las multas.
- Controlar el acceso a las operaciones mediante autenticación y autorización.

### 1.3. Entidades principales

El sistema utiliza cinco tablas relacionales en PostgreSQL y una colección en MongoDB.

| Entidad | Base de datos | Descripción |
|---|---|---|
| Persona | PostgreSQL | Almacena la información personal de las personas. |
| Jugador | PostgreSQL | Contiene la información específica de los jugadores. |
| Tipo de multas | PostgreSQL | Define los diferentes tipos de sanciones. |
| Multas | PostgreSQL | Almacena las multas registradas. |
| Temporadas | PostgreSQL | Permite organizar la información por temporadas. |
| Historial | MongoDB | Almacena los registros históricos relacionados con las multas. |

---

## 2. Requisitos del sistema

Esta sección recoge las funcionalidades que debe ofrecer Murtas y las características técnicas que debe cumplir.

### 2.1. Requisitos funcionales

- **RF-01. Gestión de personas:** almacenar y gestionar la información de las personas registradas.
- **RF-02. Gestión de jugadores:** gestionar la información específica de los jugadores del equipo.
- **RF-03. Gestión de tipos de multas:** definir y mantener los tipos de sanciones disponibles.
- **RF-04. Gestión de multas:** registrar y administrar las multas aplicadas a los jugadores.
- **RF-05. Gestión de temporadas:** organizar la información de las multas por temporadas.
- **RF-06. Consulta del historial:** conservar y consultar los movimientos históricos relacionados con las multas.
- **RF-07. Control de acceso:** restringir el acceso a determinadas operaciones según la autenticación y los permisos del usuario.

### 2.2. Requisitos no funcionales

- **RNF-01. Mantenibilidad:** organizar el código en capas para separar las responsabilidades.
- **RNF-02. Persistencia:** utilizar PostgreSQL para los datos relacionales y MongoDB para el historial.
- **RNF-03. Seguridad:** aplicar middleware para comprobar la autenticación y los permisos antes de acceder a rutas protegidas.
- **RNF-04. Portabilidad:** facilitar la ejecución del proyecto mediante Docker y Docker Compose.
- **RNF-05. Verificación:** utilizar pruebas automatizadas con Vitest para comprobar el funcionamiento del backend.

---

## 3. Tecnologías utilizadas

### 3.1. Backend

| Tecnología | Utilización |
|---|---|
| Node.js | Entorno de ejecución de JavaScript. |
| Express | Framework para desarrollar la API REST. |
| Sequelize | ORM para trabajar con PostgreSQL. |
| Mongoose | ODM para trabajar con MongoDB. |
| Vitest | Framework para realizar pruebas automatizadas. |

### 3.2. Bases de datos

- **PostgreSQL:** base de datos relacional utilizada para almacenar la información estructurada de la aplicación.
- **MongoDB:** base de datos NoSQL utilizada para almacenar el historial de multas.

### 3.3. Herramientas

- **Docker:** contenerización de la aplicación.
- **Docker Compose:** gestión y ejecución de los contenedores.
- **Git:** control de versiones.
- **GitHub:** alojamiento del repositorio.
- **npm:** gestión de dependencias.

---

## 4. Arquitectura y estructura del proyecto

### 4.1. Organización por capas

El backend sigue una arquitectura organizada en diferentes capas, separando las responsabilidades para facilitar el mantenimiento, la reutilización del código y la escalabilidad.

Las principales capas son:

| Capa | Responsabilidad |
|---|---|
| Routes | Definición de los endpoints de la API y asociación con sus middleware y controladores. |
| Controllers | Gestión de las peticiones HTTP y coordinación de la lógica de la aplicación. |
| Repositories | Comunicación con las bases de datos y ejecución de las operaciones de acceso a datos. |
| Models | Definición de las entidades y estructuras de datos mediante Sequelize y Mongoose. |
| Middlewares | Autenticación, autorización y control de las peticiones. |
| Config | Configuración de la aplicación y conexiones con las bases de datos. |

### 4.2. Responsabilidad de cada capa

**Routes**

Definen los endpoints de la API y establecen qué middleware y controlador deben ejecutarse para cada petición.

**Controllers**

Reciben las peticiones HTTP, obtienen los datos enviados por el cliente, coordinan las operaciones necesarias y devuelven las respuestas correspondientes.

**Repositories**

Centralizan las operaciones de acceso a las bases de datos. De esta manera, los controladores no necesitan conocer directamente cómo se realizan las consultas.

**Models**

Definen la estructura de los datos y las relaciones entre las entidades. Se utilizan dos tecnologías diferentes dependiendo de la base de datos:

- Sequelize para los modelos relacionales de PostgreSQL.
- Mongoose para los documentos de MongoDB.

**Middlewares**

Permiten ejecutar comprobaciones antes de llegar a los controladores, como verificar que el usuario está autenticado o que dispone de los permisos necesarios.

**Config**

Contiene la configuración necesaria para inicializar la aplicación y establecer las conexiones con las bases de datos.

### 4.3. Flujo de una petición

El funcionamiento general de una petición sigue el siguiente flujo:

1. El cliente realiza una petición HTTP a un endpoint.
2. Express recibe la petición y la dirige a la ruta correspondiente.
3. Se ejecutan los middleware asociados a esa ruta.
4. Si las comprobaciones son correctas, la petición llega al controlador.
5. El controlador utiliza el repositorio correspondiente para acceder a los datos.
6. El repositorio realiza las operaciones necesarias sobre PostgreSQL o MongoDB.
7. El controlador recibe el resultado y genera la respuesta HTTP.
8. Express devuelve la respuesta al cliente.

### 4.4. Estructura de carpetas

```
Murtas/
├── sql/
│   ├── 01_schema.sql                    # Creación del esquema de PostgreSQL
│   └── 02_seed.sql                      # Carga de datos iniciales
├── src/
│   ├── index.js                         # Punto de entrada de la aplicación
│   ├── config/
│   │   ├── constants.js                 # Constantes de la aplicación
│   │   ├── db_mongo.js                  # Configuración y conexión a MongoDB
│   │   ├── db.js                        # Configuración y conexión a PostgreSQL
│   │   └── env.js                       # Lectura de las variables de entorno
│   ├── controllers/                     # Lógica de los endpoints
│   │   ├── auth/                        # Controladores de autenticación
│   │   ├── historial/                   # Controladores del historial
│   │   ├── jugador/                     # Controladores de jugadores
│   │   ├── multa/                       # Controladores de multas
│   │   ├── temporada/                   # Controladores de temporadas
│   │   └── tipoMulta/                   # Controladores de tipos de multa
│   ├── middlewares/
│   │   ├── isAdmin.middleware.js        # Comprobación de permisos de administrador
│   │   ├── isAuthenticated.middleware.js # Comprobación de usuario autenticado
│   │   └── isJugador.middleware.js      # Comprobación de que el usuario es jugador
│   ├── models/
│   │   ├── historial.model.js           # Modelo del historial (MongoDB)
│   │   ├── index.js                     # Índice y relaciones de los modelos
│   │   ├── jugador.model.js             # Modelo de jugador
│   │   ├── multasJugador.model.js       # Modelo de las multas de los jugadores
│   │   ├── persona.model.js             # Modelo de persona
│   │   ├── temporada.model.js           # Modelo de temporada
│   │   └── tipoMultas.model.js          # Modelo de tipos de multa
│   ├── repositories/
│   │   ├── auth.repository.js           # Acceso a datos de autenticación
│   │   ├── historial.repository.js      # Acceso a datos del historial
│   │   ├── jugador.repository.js        # Acceso a datos de jugadores
│   │   ├── multa.repository.js          # Acceso a datos de multas
│   │   └── tipoMulta.repository.js      # Acceso a datos de tipos de multa
│   └── routes/
│       ├── api/                         # Rutas de la API
│       └── router.js                    # Enrutador principal
├── tests/                               # Pruebas automatizadas
├── .env                                 # Variables de entorno locales (no se sube al repositorio)
├── .env.example                         # Plantilla de variables de entorno
├── .gitignore                           # Archivos excluidos de Git
├── docker-compose.yml                   # Configuración de los servicios Docker
├── Dockerfile                           # Imagen Docker de la aplicación
├── Memoria.md                           # Memoria del proyecto
├── package.json                         # Dependencias y scripts del proyecto
└── README.md                            # Documentación general del proyecto
```


---

## 5. Modelo de datos

El modelo de datos de Murtas combina un modelo relacional para la información principal y un modelo documental para el historial.

### 5.1. Modelo relacional: PostgreSQL

PostgreSQL almacena las entidades principales de la aplicación.

| Tabla | Responsabilidad |
|---|---|
| `persona` | Información personal. |
| `jugador` | Información de los jugadores. |
| `tipo_multas` | Clasificación de las multas. |
| `multas` | Registro de las multas aplicadas. |
| `temporadas` | Organización de las diferentes temporadas. |

Las relaciones entre estas tablas permiten mantener la integridad de la información y evitar duplicidades.

La aplicación utiliza Sequelize como ORM para trabajar con las tablas mediante modelos de JavaScript.


### 5.2. Diagrama entidad-relación

El siguiente diagrama representa las cinco tablas relacionales de PostgreSQL y sus relaciones.

```mermaid
erDiagram
    PERSONA ||--o| JUGADOR : "puede ser"
    JUGADOR ||--o{ MULTAS : "recibe"
    TIPO_MULTAS ||--o{ MULTAS : "clasifica"
    TEMPORADAS ||--o{ MULTAS : "agrupa"

    PERSONA {
        int id_persona PK
    }
    JUGADOR {
        int id_jugador PK
        int id_persona FK, UK
    }
    TIPO_MULTAS {
        int id_tipo_multa PK
    }
    TEMPORADAS {
        int id_temporada PK
    }
    MULTAS {
        int id_multa PK
        int id_jugador FK
        int id_tipo_multa FK
        int id_temporada FK
    }
```

| Relación | Cardinalidad | Descripción |
|---|---|---|
| Persona – Jugador | 1 a 0..1 | Una persona puede ser jugador; cada jugador corresponde a una persona. |
| Jugador – Multas | 1 a 0..N | Un jugador puede tener varias multas. |
| Tipo de multas – Multas | 1 a 0..N | Un tipo puede aplicarse a varias multas. |
| Temporadas – Multas | 1 a 0..N | Una temporada puede agrupar varias multas. |

### 5.3. Modelo documental: MongoDB

MongoDB utiliza una colección denominada `historial`.

Esta colección permite almacenar información histórica relacionada con las operaciones y movimientos de las multas.

Para trabajar con esta base de datos se utiliza Mongoose, un ODM que permite definir esquemas, modelos y validaciones para los documentos.

### 5.4. Estructura de la colección historial

La colección `historial` de MongoDB almacena los registros históricos relacionados con las multas. Su esquema se define con Mongoose.

| Campo | Tipo de dato | Obligatorio | Descripción |
|---|---|---|---|
| `_id` | ObjectId | Automático | Identificador único del documento. |
| `accion` | String | Sí | Acción realizada. Solo admite los valores de `ACCIONES_HISTORIAL`. |
| `usuario` | String | Sí | Usuario que realiza la acción. |
| `usuarioAfectado` | String | Sí | Usuario al que afecta la acción. Alias: `usuario_afectado`. |
| `entidad` | String | No | Tipo de entidad afectada. Se guarda en mayúsculas. |
| `idEntidad` | String | No | Identificador de la entidad afectada. Alias: `id_entidad`. |
| `resumen` | String | Sí | Descripción breve de la acción. |
| `created_at` | Date | Automático | Fecha de creación del registro. |
| `updated_at` | Date | Automático | Fecha de la última modificación. |

Los campos de texto, salvo `accion`, eliminan los espacios al principio y al final. Al convertir un documento a JSON se omite el campo interno `__v`.

#### Ejemplo de documento

```json
{
  "_id": "665f1c2a9b1e4a3d8c7f0a12",
  "accion": "VALOR_DE_ACCIONES_HISTORIAL",
  "usuario": "admin_ejemplo",
  "usuarioAfectado": "jugador_ejemplo",
  "entidad": "MULTA",
  "idEntidad": "15",
  "resumen": "Multa registrada al jugador",
  "created_at": "2026-11-29T20:00:00.000Z",
  "updated_at": "2026-11-29T20:00:00.000Z",
  "__v": 0
}
```

Los valores del ejemplo son ficticios.
### 5.5. Justificación de la utilización de dos bases de datos

La combinación de PostgreSQL y MongoDB permite aprovechar las ventajas de ambos sistemas:

- PostgreSQL proporciona consistencia e integridad en la información relacional.
- MongoDB permite almacenar información histórica mediante documentos.
- Cada base de datos tiene una responsabilidad diferenciada dentro de la aplicación.

Esta separación permite utilizar el sistema de almacenamiento más adecuado según el tipo de información que se necesita gestionar.

---

## 6. Diseño de la API y seguridad

### 6.1. API REST

Murtas utiliza Express para exponer una API REST que permite al cliente comunicarse con el backend mediante peticiones HTTP.

Los métodos HTTP utilizados en una API REST permiten realizar diferentes operaciones sobre los recursos:

| Método | Uso |
|---|---|
| GET | Consultar recursos. |
| POST | Crear recursos. |
| PUT | Actualizar un recurso. |
| PATCH | Actualizar parcialmente un recurso. |

### 6.2. Endpoints de la API

La API cuenta con 23 endpoints organizados en cinco módulos. Se utiliza `GET` para consultar, `POST` para crear o enviar datos, `PUT` para modificar y `PATCH` para cambiar estados.

#### Auth: registro y sesión

| Método | Ruta | Descripción | Permisos |
|---|---|---|---|
| POST | /auth/register | Crear persona | isAuthenticated, isJugador, isAdmin  |
| POST | /auth/login | Iniciar sesión | Público |
| POST | /auth/logout | Cerrar sesión | isAuthenticated |
| GET | /auth/me | Consultar el usuario autenticado | isAuthenticated  |

#### Jugadores: gestión de la plantilla

| Método | Ruta | Descripción | Permisos |
|---|---|---|---|
| GET | /jugadores | Listar jugadores | isAuthenticated |
| GET | /jugadores/:id | Consultar un jugador por id | isAuthenticated |
| POST | /jugadores | Crear jugador | isAuthenticated, isJugador, isAdmin  |
| PUT | /jugadores/:id | Modificar jugador | isAuthenticated, isJugador, isAdmin  |
| PATCH | /jugadores/:id/estado | Modificar el estado de un jugador | isAuthenticated, isJugador, isAdmin  |

#### Multas: multas de los jugadores

| Método | Ruta | Descripción | Permisos |
|---|---|---|---|
| GET | /multas | Listar multas | isAuthenticated, isJugador |
| GET | /multas/:id | Consultar una multa por id | isAuthenticated, isJugador |
| GET | /multas/filtrar?idJugador={idJugador}&idTemporada={idTemporada} | Consultar multas filtradas | isAuthenticated, isJugador |
| POST | /multas | Crear multa | isAuthenticated, isJugador, isAdmin |
| PUT | /multas/:id | Modificar multa | isAuthenticated, isJugador, isAdmin  |
| PATCH | /multas/:id/pagar | Pagar multa | isAuthenticated, isJugador |
| PATCH | /multas/:id/anular | Anular multa | isAuthenticated, isJugador, isAdmin  |

#### Tipos de multa: catálogo de sanciones

| Método | Ruta | Descripción | Permisos |
|---|---|---|---|
| GET | /tiposMultas | Listar tipos de multa | isAuthenticated, isJugador, isAdmin  |
| GET | /tiposMultas/:id | Consultar un tipo por id | isAuthenticated, isJugador, isAdmin  |
| POST | /tiposMultas | Crear tipo de multa | isAuthenticated, isJugador, isAdmin  |
| PUT | /tiposMultas/:id | Modificar tipo de multa | isAuthenticated, isJugador, isAdmin  |
| PATCH | /tiposMultas/:id/anular | Anular tipo de multa | isAuthenticated, isJugador, isAdmin  |

#### Historial: registro de acciones

| Método | Ruta | Descripción | Permisos |
|---|---|---|---|
| GET | /historial | Consultar el historial | isAuthenticated, isJugador, isAdmin  |
| GET | /historial/:id | Buscar en el historial por id | isAuthenticated, isJugador, isAdmin  |

### 6.3. Autorización mediante middleware

Los middleware permiten separar las comprobaciones de seguridad de la lógica de los controladores.

Entre las comprobaciones del sistema se encuentran:

- **isAuthenticated:** comprueba que existe un usuario autenticado antes de permitir el acceso a determinadas rutas.
- **isJugador:** comprueba que el usuario autenticado corresponde a un jugador.
- **isAdmin:** comprueba que el usuario dispone de permisos de administración.

Estas comprobaciones permiten restringir el acceso a las operaciones según el tipo de usuario y sus permisos.

### 6.4. Flujo de autenticación y autorización

El funcionamiento general es el siguiente:

1. El usuario envía sus credenciales mediante una petición de inicio de sesión.
2. El controlador comprueba las credenciales recibidas.
3. Si son correctas, se establece la autenticación del usuario.
4. En las siguientes peticiones protegidas se comprueba la identidad del usuario mediante los middleware.
5. Si el usuario no cumple los requisitos de acceso, la petición se rechaza.
6. Si las comprobaciones son correctas, la petición continúa hasta el controlador correspondiente.

---

## 7. Gestión de errores

El backend contempla la gestión de errores producidos durante el procesamiento de las peticiones HTTP y las operaciones con las bases de datos.

Los códigos de estado HTTP permiten comunicar al cliente el resultado de cada operación.

### 7.1. Códigos de éxito

| Código | Descripción |
|---|---|
| 200 | La petición se ha procesado correctamente. |
| 201 | Se ha creado un recurso correctamente. |

### 7.2. Códigos de error

| Código | Descripción |
|---|---|
| 400 | Los datos enviados no son válidos. |
| 401 | El usuario no está autenticado. |
| 403 | El usuario no dispone de permisos suficientes. |
| 404 | El recurso solicitado no existe. |
| 500 | Se ha producido un error interno del servidor. |

Estos códigos representan respuestas HTTP habituales.

### 7.3. Tratamiento de errores


Los errores se gestionan en el controlador, validando los datos de entrada y capturando las excepciones con `try/catch`. A continuación se muestra como ejemplo la creación de una multa.

| Situación | Código | Mensaje |
|---|---|---|
| Identificador de jugador o de tipo de multa no válido | 400 | El jugador y el tipo de multa son obligatorios y deben ser válidos |
| Importe vacío, no numérico o negativo | 400 | El importe de la multa debe ser un número válido y no negativo |
| El repositorio no devuelve ninguna multa | 404 | Tipo de multa no encontrado |
| Error de validación o de clave foránea de Sequelize | 400 | Los datos de la multa no son válidos |
| Cualquier otra excepción | 500 | Error al asignar la multa |

Si la operación se completa, se devuelve el código 201 con la multa creada.

#### Errores de base de datos

```javascript
} catch (error) {
    console.error("Error al crear multa:", error);

    if (
        error.name === "SequelizeValidationError" ||
        error.name === "SequelizeForeignKeyConstraintError"
    ) {
        return res.status(400).json({
            ok: false,
            mensaje: "Los datos de la multa no son válidos"
        });
    }

    return res.status(500).json({
        ok: false,
        mensaje: "Error al asignar la multa"
    });
}
```

El error completo se registra en la consola del servidor, mientras que el cliente solo recibe un mensaje genérico.

#### Ejemplo de respuesta de error

```json
{
  "ok": false,
  "mensaje": "Error al asignar la multa"
}
```

---

## 8. Pruebas automatizadas

El proyecto utiliza **Vitest** para realizar pruebas unitarias del backend. Los mocks (`vi.fn()`) simulan las dependencias, lo que permite probar la lógica sin conectar con las bases de datos.

### 8.1 Pruebas del middleware `isAdmin`

En Murtas, el permiso de administrador depende de la propiedad `capitan` del jugador.

| Caso | Entrada | Resultado esperado |
|---|---|---|
| El jugador es administrador | `capitan: true` | Se llama a `next()` y no se envía ningún error. |
| El jugador no es administrador | `capitan: false` | Respuesta 403 con mensaje de error y no se llama a `next()`. |
| No existe un jugador | `req` vacío | Respuesta 403 y no se llama a `next()`. |

Las pruebas siguen el patrón **Arrange, Act, Assert**: se preparan los datos, se ejecuta el middleware y se comprueba el resultado.

```javascript
it("debe rechazar el acceso si el jugador no es administrador", () => {
    // Arrange
    const req = { jugador: { capitan: false } };
    const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn()
    };
    const next = vi.fn();

    // Act
    isAdmin(req, res, next);

    // Assert
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
        ok: false,
        message: "No tienes permisos de administrador"
    });
    expect(next).not.toHaveBeenCalled();
});
```


### 8.2. Ejecución de las pruebas

Para ejecutar las pruebas una sola vez:

```bash
npx vitest run
```

Para ejecutar las pruebas en modo observación:

```bash
npx vitest
```

Si se ejecutan las pruebas desde el entorno local, es necesario tener Node.js y las dependencias del proyecto instaladas.

También se puede ejecutar Vitest desde el contenedor si el entorno Docker dispone de las dependencias necesarias.



---

## 9. Docker, instalación y ejecución

### 9.1. Entorno con Docker

El proyecto utiliza Docker para facilitar la construcción y ejecución de la aplicación dentro de un entorno aislado.

De esta manera, se evita depender de una configuración manual del entorno de ejecución en cada equipo.

### 9.2. Dockerfile

El Dockerfile define las instrucciones necesarias para construir la imagen de la aplicación.

```dockerfile
FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

| Instrucción | Función |
|---|---|
| `FROM node:20-slim` | Define la imagen base: Node.js 20 sobre una versión reducida de Debian. |
| `WORKDIR /app` | Establece el directorio de trabajo dentro del contenedor. |
| `COPY package*.json ./` | Copia los archivos de dependencias. |
| `RUN npm install` | Instala las dependencias. |
| `COPY . .` | Copia el resto del proyecto al contenedor. |
| `EXPOSE 3000` | Documenta el puerto que utiliza la aplicación; no lo publica por sí solo. |
| `CMD ["npm", "run", "dev"]` | Ejecuta el script `dev` al iniciar el contenedor. |

La copia inicial de los archivos `package.json` y `package-lock.json` permite aprovechar la caché de Docker y evitar reinstalar las dependencias cuando solo cambia el código fuente.

### 9.3. Docker Compose


Docker Compose permite arrancar todo el entorno con un único comando. El proyecto define cuatro servicios:

- **app:** la API de Node.js y Express.
- **postgres:** almacena los datos relacionales. La aplicación se conecta a él.
- **mongo:** almacena el historial. La aplicación se conecta a él.
- **pgadmin:** permite administrar PostgreSQL desde el navegador.

Los contenedores se pueden eliminar y volver a crear, por lo que se utilizan volúmenes para conservar información fuera de ellos:

- **postgres_data:** datos de PostgreSQL.
- **mongo_data:** datos de MongoDB.

Así, las multas y el historial se mantienen después de ejecutar `docker compose down`.

Durante el desarrollo, la carpeta del proyecto se monta en `/app` y un volumen anónimo conserva las dependencias del contenedor en `/app/node_modules`. La API es accesible en `http://localhost:APP_PORT`, sustituyendo `APP_PORT` por el valor configurado en `.env`.


### 9.4. Seguridad de Docker

Es importante evitar que archivos que contienen información sensible, como `.env`, se incorporen a la imagen de Docker.

El proyecto utiliza un archivo `.dockerignore` que excluye los archivos y directorios que no deben copiarse durante la construcción de la imagen.

Por ejemplo:

```text
node_modules
.env
.git
```

### 9.5. Requisitos previos

Para ejecutar el proyecto es necesario disponer de:

- Git.
- Docker.
- Docker Compose.

Si se desea ejecutar el backend o las pruebas directamente desde el entorno local, también es necesario disponer de Node.js y npm.

### 9.6. Clonar el repositorio

Clonar el repositorio desde GitHub:

```bash
git clone URL_DEL_REPOSITORIO
```

### 9.7. Acceder al directorio del proyecto

```bash
cd Murtas
```

### 9.8. Configurar las variables de entorno

El proyecto incluye un archivo `.env.example` como plantilla. Para configurar la aplicación, se copia como `.env` en la raíz del proyecto y se rellenan sus valores:

```bash
cp .env.example .env
```

| Variables | Función |
|---|---|
| `APP_HOST`, `APP_PORT` | Dirección y puerto de la aplicación. |
| `POSTGRES_HOST`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Conexión con PostgreSQL. |
| `FRONTEND_URL` | Dirección del frontend. |
| `PGADMIN_HOST`, `PGADMIN_PORT`, `PGADMIN_EMAIL`, `PGADMIN_PASSWORD` | Configuración y acceso a pgAdmin. |
| `MONGO_HOST`, `MONGO_PORT`, `MONGO_USER`, `MONGO_PASSWORD`, `MONGO_DB`, `MONGO_AUTH_SOURCE` | Conexión y autenticación con MongoDB. |
| `JWT_SECRET` | Clave secreta para firmar y verificar los tokens JWT. |

El archivo `.env` contiene credenciales, por lo que no debe subirse al repositorio.

### 9.9. Construir y arrancar los contenedores

Una vez configurado el entorno, se puede construir la imagen y arrancar la aplicación mediante Docker Compose.

```bash
docker compose up --build
```

Este comando construye las imágenes necesarias y arranca los servicios definidos en Docker Compose.

### 9.10. Arrancar los contenedores en segundo plano

```bash
docker compose up -d --build
```

### 9.11. Consultar los registros de ejecución

```bash
docker compose logs -f
```

Permite consultar los registros de los servicios y detectar posibles errores durante la ejecución.

### 9.12. Comprobar el estado de los contenedores

```bash
docker compose ps
```

### 9.13. Detener los contenedores

```bash
docker compose down
```

### 9.14. Inicio de la aplicación

La aplicación se ejecuta dentro del contenedor mediante el comando:

```bash
npm run dev
```

Este comando inicia el servidor en el modo definido por el script `dev` de `package.json`.

El Dockerfile indica que la aplicación utiliza el puerto `3000`. La dirección desde la que se puede acceder a la API depende del mapeo de puertos definido en Docker Compose.


---

## 10. Mejoras futuras

Entre las posibles mejoras y ampliaciones del proyecto se encuentran:

- Ampliar las funcionalidades de consulta y filtrado de multas.
- Incorporar estadísticas sobre las multas acumuladas por los jugadores.
- Mejorar las herramientas de consulta del historial.
- Incorporar nuevas funcionalidades de administración.
- Ampliar la cobertura de las pruebas automatizadas.
- Implementar pruebas de integración para comprobar el funcionamiento conjunto de controladores, repositorios y bases de datos.
- Mejorar la documentación de los endpoints de la API.

---

## Proyecto

**Murtas - Gestión de multas de un equipo de rugby.**

API REST desarrollada para centralizar la gestión de las multas de los jugadores, facilitar su administración y mantener un seguimiento organizado de las sanciones a lo largo de las diferentes temporadas.