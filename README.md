# Pacientes Zustand 🐶🐱​🐹​🐰​

Administrador de pacientes de veterinaria, hecho con React - TypeScript - React Hook Form - Zustand, con las siguientes características:

- Creación de pacientes.
- Validación de formulario con React Hook Form.
- Asignación de "id" único a cada paciente con "uuid".
- Estado global con Zustand.
- Persistencia de datos con Zustand | "localStorage"
- Alertas al crear, actualizar y eliminar pacientes con "react-toastify".
- Utiliza TailwindCSS para los estilos.


## Run Server 🏃​

Para **desarrollo**: 

1) Instalar dependencias.

```bash
pnpm i
```

2) Correr servidor con:

```bash
pnpm run dev
```
___

Para **producción**: 

1) Repetir pasos No.1 de desarrollo.

2) Generar carpeta "dist" con:

```bash
pnpm run build
```

3) Subir carpeta "dist" al servidor.
    
## Dependencias ​👨‍💻

| Dependencia       | Descripción                                                        |
| ----------------- | ------------------------------------------------------------------ |
| [uuid](https://www.npmjs.com/package/uuid) | Genera "ids" unicos |
| [react-hook-form](https://react-hook-form.com/) | Formularios eficientes, flexibles y extensibles con validación fácil de usar. |
| [react-toastify](https://www.npmjs.com/package/react-toastify) | permite agregar notificaciones a tu aplicación con facilidad. |
| [zustand](https://github.com/pmndrs/zustand) | Una solución de gestión de estado pequeña, rápida y escalable que utiliza principios Flux simplificados. |
## Screenshots 📷​

![App Screenshot](./preview.jpg)