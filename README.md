# Murtas_backend
# Murtas

**Murtas** es una aplicación web orientada a la gestión de multas dentro de un equipo de rugby. Su objetivo es facilitar la administración de las sanciones económicas de los jugadores, permitiendo organizar las multas por temporadas, gestionar sus tipos y mantener un registro histórico.

El proyecto utiliza una arquitectura backend basada en Node.js y Express, combinando una base de datos relacional PostgreSQL con una base de datos NoSQL MongoDB.

## Índice

- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Arquitectura del proyecto](#arquitectura-del-proyecto)
- [Bases de datos](#bases-de-datos)
- [Funcionalidades](#funcionalidades)
- [Autenticación y autorización](#autenticación-y-autorización)
- [Pruebas automatizadas](#pruebas-automatizadas)
- [Instalación y configuración](#instalación-y-configuración)
- [Ejecución del proyecto](#ejecución-del-proyecto)

## Tecnologías utilizadas

### Backend

- **Node.js:** Entorno de ejecución de JavaScript.
- **Express:** Framework para desarrollar la API REST.
- **Sequelize:** ORM para trabajar con la base de datos PostgreSQL.
- **Mongoose:** ODM para trabajar con la base de datos MongoDB.
- **Vitest:** Framework para realizar pruebas automatizadas.

### Bases de datos

- **PostgreSQL:** Almacenamiento de información estructurada y relacional.
- **MongoDB:** Almacenamiento del historial de multas.

### Herramientas

- **Git y GitHub:** Control de versiones y alojamiento del código.
- **npm:** Gestión de dependencias.

## Arquitectura del proyecto

El backend sigue una arquitectura organizada en diferentes capas, separando las responsabilidades para facilitar el mantenimiento, la reutilización del código y la escalabilidad.

Las principales capas son:

| Capa | Responsabilidad |
|---|---|
| Routes | Definición de los endpoints de la API. |
| Controllers | Gestión de las peticiones HTTP y coordinación de la lógica. |
| Repositories | Acceso y comunicación con las bases de datos. |
| Models | Definición de las entidades y modelos de datos. |
| Middlewares | Autenticación, autorización y validación de peticiones. |
| Config | Configuración y conexión con las bases de datos. |

Esta separación permite mantener una estructura clara y evitar que la lógica de negocio, las peticiones HTTP y el acceso a datos estén mezclados.

## Bases de datos

El proyecto utiliza dos sistemas de almacenamiento diferentes, aprovechando las características de cada uno.

### PostgreSQL

Se utiliza PostgreSQL para almacenar los datos principales de la aplicación mediante un modelo relacional.

Las entidades principales son:

| Tabla | Descripción |
|---|---|
| `persona` | Información personal de las personas registradas. |
| `jugador` | Información específica de los jugadores. |
| `tipo_multas` | Clasificación de los diferentes tipos de multas. |
| `multas` | Registro de las multas aplicadas. |
| `temporadas` | Información de las temporadas del equipo. |

### MongoDB

MongoDB se utiliza para almacenar la siguiente colección:

| Colección | Descripción |
|---|---|
| `historial` | Registro histórico de los movimientos y cambios relacionados con las multas. |

La utilización de MongoDB permite almacenar información histórica de forma flexible, complementando los datos relacionales de PostgreSQL.

### Justificación de la arquitectura de datos

La combinación de PostgreSQL y MongoDB permite aprovechar las ventajas de ambos sistemas:

- PostgreSQL garantiza la organización y consistencia de los datos relacionales.
- MongoDB proporciona flexibilidad para almacenar información histórica.
- Cada base de datos tiene una responsabilidad diferenciada dentro de la aplicación.

## Funcionalidades

La aplicación está orientada a la gestión de las multas de un equipo de rugby.

Entre las principales áreas del sistema se encuentran:

- **Gestión de personas:** Administración de la información personal.
- **Gestión de jugadores:** Administración de los jugadores del equipo.
- **Gestión de tipos de multas:** Organización y clasificación de las sanciones.
- **Gestión de multas:** Registro y administración de las multas.
- **Gestión de temporadas:** Organización de las multas en función de las temporadas.
- **Historial:** Conservación del registro histórico de los movimientos relacionados con las multas.

## Autenticación y autorización

El backend incorpora un sistema de autenticación y autorización mediante middleware de Express.

Los middleware permiten controlar el acceso a los diferentes endpoints de la API antes de que las peticiones lleguen a los controladores.

Se separan las responsabilidades de:

- **Autenticación:** Comprobar que el usuario ha iniciado sesión correctamente.
- **Identificación del jugador:** Comprobar que el usuario autenticado corresponde a un jugador.
- **Autorización:** Comprobar si el jugador dispone de los permisos necesarios para realizar determinadas operaciones.

De esta manera, se protege el acceso a los recursos de la aplicación según los permisos de cada usuario.

## Pruebas automatizadas

El proyecto utiliza **Vitest** para realizar pruebas automatizadas y comprobar el correcto funcionamiento de la lógica del backend.

Se realizan pruebas unitarias utilizando mocks para simular las dependencias externas, como los repositorios.

Esto permite comprobar el comportamiento de los controladores y middleware sin necesidad de realizar conexiones reales con las bases de datos.

Para ejecutar las pruebas:

```bash
npx vitest
```

Para ejecutar las pruebas en modo observación, permitiendo detectar cambios y volver a ejecutarlas automáticamente:

```bash
npx vitest --watch
```

## Instalación y configuración

### 1. Clonar el repositorio

Clonar el repositorio desde GitHub:

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Acceder al directorio del proyecto

```bash
cd Murtas
```

### 3. Instalar las dependencias

Instalar todas las dependencias necesarias para ejecutar el proyecto:

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto con la configuración necesaria para conectar con las bases de datos PostgreSQL y MongoDB.

Ejemplo orientativo:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=murtas
DB_USER=postgres
DB_PASSWORD=

MONGODB_URI=mongodb://localhost:27017/murtas
```

Los nombres de las variables deben coincidir con los utilizados en la configuración del proyecto.

### 5. Preparar las bases de datos

Asegurarse de que los servicios de PostgreSQL y MongoDB están instalados y en funcionamiento.

También es necesario disponer de la base de datos PostgreSQL y configurar el acceso a MongoDB para que la aplicación pueda conectarse correctamente.

## Ejecución del proyecto

El proyecto utiliza Docker para construir y ejecutar la aplicación dentro de un contenedor.

Para construir la imagen y arrancar los contenedores:

```bash
docker compose up --build
```

Para arrancar los contenedores en segundo plano:

```bash
docker compose up -d --build
```

Para detener los contenedores:

```bash
docker compose down
```

Para consultar los registros de ejecución:

```bash
docker compose logs -f
```

Para comprobar el estado de los contenedores:

```bash
docker compose ps
```

La configuración de Docker se encuentra definida en el archivo `Dockerfile`, mientras que la configuración de los servicios se gestiona mediante `docker-compose.yml` o `compose.yaml`.

La aplicación se ejecuta mediante el comando `npm run dev` dentro del contenedor y utiliza el puerto `3000`.

## Gestión del código

El proyecto utiliza Git para el control de versiones y GitHub como plataforma de alojamiento del repositorio.

Se recomienda no subir archivos que contengan información sensible, como las variables de entorno del archivo `.env`, ni archivos generados o dependencias que deban instalarse mediante npm.

---

## Proyecto

**Murtas - Gestión de multas de un equipo de rugby.**

Aplicación desarrollada para facilitar la administración, organización y seguimiento de las multas de los jugadores a lo largo de las diferentes temporadas.