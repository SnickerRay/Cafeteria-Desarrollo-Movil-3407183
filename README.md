# Bruma Café — Semana 08: Autenticación JWT

Aplicación móvil de demostración desarrollada con Expo, React Native y TypeScript. El dominio aplicado es una cafetería: Home presenta el menú de Bruma Café y Perfil muestra los datos de la cuenta autenticada.

## Funcionalidades implementadas

- Login con `username` y `password` usando React Hook Form y Zod.
- Autenticación mediante `POST https://dummyjson.com/auth/login`.
- Access token y refresh token guardados con Expo SecureStore.
- Zustand con `persist` y `partialize`; solo persiste `user` e `isAuthenticated`, nunca los JWT.
- Recuperación de sesión al iniciar con `GET /auth/me`.
- Navegación condicional entre Auth (Login/Registro) y App (Inicio/Perfil).
- Interceptor Axios para detectar 401, renovar tokens y reintentar la petición original.
- Logout que elimina ambos tokens y limpia el estado.
- Registro de demostración con confirmación de contraseña y validación Zod.
- Home adaptado a Bruma Café con menú de bebidas y productos.
- Perfil con nombre, correo, usuario e información de cuenta.

## Credenciales de prueba

| Campo | Valor |
|---|---|
| Usuario | `emilys` |
| Contraseña | `emilyspass` |

## Instalación y ejecución

Requiere Node.js y pnpm.

```powershell
pnpm install
pnpm start
```

Para abrir Android:

```powershell
pnpm android
```

Verificación de TypeScript:

```powershell
pnpm exec tsc --noEmit
```

Verificación de compatibilidad de dependencias Expo:

```powershell
pnpm exec expo install --check
```

## Seguridad de tokens

- `src/services/tokenService.ts` centraliza el acceso a Expo SecureStore.
- Las claves `auth_access_token` y `auth_refresh_token` se almacenan en SecureStore.
- AsyncStorage se usa únicamente como almacenamiento de persistencia de Zustand para `user` e `isAuthenticated`.
- Los tokens no se almacenan en AsyncStorage ni en MMKV.

## Nota sobre el registro

DummyJSON es una API de demostración. `POST /users/add` devuelve una respuesta simulada, pero no persiste el usuario ni crea credenciales que luego puedan utilizarse para iniciar sesión. Para probar el flujo de autenticación usa `emilys / emilyspass`. En una aplicación real, el registro debe conectarse a un backend propio.

## Estructura

```text
bruma-cafe-week08/
├── App.tsx
├── index.js
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── components/
    ├── navigation/
    ├── schemas/
    ├── screens/
    ├── services/
    ├── stores/
    ├── theme/
    └── types/
```

## Estado de validación

El proyecto fue revisado estáticamente y se verificó la estructura de sus archivos y configuraciones. Antes de la demostración, ejecuta en tu equipo `pnpm install`, `pnpm exec tsc --noEmit` y `pnpm exec expo install --check`. La ejecución en Expo Go y la demostración en dispositivo deben comprobarse localmente.
