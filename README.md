# 📅 Reservation System - Frontend

Sistema de gestión de reservas desarrollado con **Angular 21** (Standalone Components). Esta aplicación permite a los usuarios visualizar, crear y gestionar estados de reservas de servicios de forma dinámica y eficiente.

## 🚀 Características

- **Gestión de Reservas:** Visualización en tiempo real mediante una tabla interactiva.
- **Formularios Reactivos:** Validación estricta de datos (Email, campos obligatorios, longitudes mínimas).
- **Arquitectura Moderna:** Uso de **Signals** para un manejo de estado reactivo y eficiente.
- **Diseño Responsivo:** Interfaz construida con **Tailwind CSS**, adaptable a móviles y escritorio.
- **Navegación Fluida:** Implementación de Angular Router para una experiencia Single Page Application (SPA).
- **Consumo de API:** Uso de la API [reservation-backend](https://github.com/ever077/reservation-backend.git) creada con **Spring Boot**.

## 📸 Vista Previa

### Listado de Reservas
<img src="./screenshots/listado.png" alt="Listado de Reservas" width="700">

### Nueva Reserva
<img src="./screenshots/formulario.png" alt="Formulario de Registro" width="500">

> **Aclaraciónes:**
> - El botón de "Confirmar Reserva" se habilita al completar el formulario.
> - Debajo de los campos se muestran las advertencias.

## 🛠️ Stack Tecnológico

- **Framework:** Angular 21
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Estado:** Angular Signals
- **Validaciones:** Reactive Forms

## 📁 Estructura del Proyecto

```text
src/app/
├── components/          # Componentes reutilizables (list, form, etc.)
├── models/              # Interfaces y Enums (Reservation, Status)
├── services/            # Lógica de comunicación con la API (HttpClient)
├── app.routes.ts        # Definición de rutas de navegación
└── app.config.ts        # Configuración global del proyecto
environments/
└── environments.ts
```

## 📋 Requisitos Previos

Este proyecto requiere que el servidor backend esté en ejecución. El repositorio correspondiente es:
* **Backend:** [reservation-backend](https://github.com/ever077/reservation-backend.git)
  * **Stack:** Spring Boot 4
  * **Base de Datos:** PostgreSQL 18
  * **Puerto por defecto:** 8080


## ⚙️ Instalación y Uso

1. Clonar el repositorio
```bash
git clone https://github.com/ever077/reservation-frontend.git
cd reservation-frontend

Usa el código con precaución.
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar entorno
Asegúrate de que la URL de tu backend en Spring Boot coincida en el archivo `src/environments/environment.ts`:
```typescript
export const environment = {
  apiUrl: 'http://localhost:8080/api/v1/reservations'
};
```

4. Ejecutar servidor de desarrollo
```bash
ng serve
```

Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si realizas cambios.

## 🧪 Pruebas y Calidad

Para ejecutar las pruebas unitarias con **Vitest**:

```bash
ng test
```

Para generar el bundle de producción:

```bash
ng build
```

## ✒️ Autor

Proyecto desarrollado por **Godoy, Ever Dario** (4E-Software) como parte de la formación práctica en DevSeniorCode.

**Github:** [ever077](https://github.com/ever077/)


**Nota:** Este proyecto es educativo y está diseñado para demostrar habilidades en el desarrollo de microservicios y aplicaciones empresariales.

---

⌨️ con ❤️ por Ever 😊