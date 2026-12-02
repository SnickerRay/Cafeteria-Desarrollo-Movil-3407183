# Bruma Café — Semana 08: Autenticación JWT

Aplicación móvil de práctica desarrollada con Expo, React Native y TypeScript. El dominio asignado para la adaptación es una cafetería: la pantalla de inicio presenta el menú de Bruma Café y el perfil muestra la información de la cuenta autenticada.

## Funcionalidades

- Inicio de sesión con `username` y `password` mediante React Hook Form y Zod.
- Autenticación contra `POST https://dummyjson.com/auth/login`.
- Access token y refresh token almacenados exclusivamente con Expo SecureStore.
- Zustand para el estado de autenticación; `persist` + `partialize` guardan únicamente el usuario y el indicador de sesión, nunca los JWT.
- Validación de la sesión al iniciar la aplicación mediante `GET /auth/me`.
- Navegación condicional entre el flujo Auth (Login/Registro) y la aplicación (Inicio/Perfil).
- Interceptor Axios que detecta respuestas 401, renueva los tokens y reintenta la petición original. Si la renovación falla, cierra la sesión.
- Perfil con nombre, correo, usuario e ID, además de cierre de sesión.
- Menú de productos de Bruma Café presentado en Home.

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

Para abrir Android con Expo Go:

```powershell
pnpm android
```

Verificación de TypeScript:

```powershell
pnpm exec tsc --noEmit
```

## Almacenamiento y seguridad

- `src/services/tokenService.ts` encapsula SecureStore.
- Los tokens se guardan en `auth_access_token` y `auth_refresh_token`.
- AsyncStorage se utiliza únicamente como backend de persistencia de Zustand para datos no secretos (`user` e `isAuthenticated`).
- Los tokens no se guardan en AsyncStorage ni en MMKV.

## Registro de demostración

DummyJSON permite probar `POST /users/add`, pero su API de demostración no persiste los usuarios creados ni permite iniciar sesión con esas nuevas credenciales. La pantalla informa esta limitación. Para demostrar autenticación funcional, utiliza las credenciales de prueba indicadas arriba. En un producto real, el registro debe conectarse a un backend propio.

## Estructura principal

```text
src/
├── components/FormField.tsx
├── navigation/       # Auth, App y Root navigators
├── schemas/          # Validación Zod
├── screens/          # Login, Registro, Home y Perfil
├── services/         # Axios, authService y SecureStore
├── stores/           # Zustand authStore
├── theme/            # Tema visual Bruma Café
└── types/            # Tipos de autenticación
```

## Estado de validación

Ejecuta `pnpm exec tsc --noEmit` y `pnpm exec expo install --check` en el entorno local antes de la demostración. La compilación y ejecución en dispositivo deben comprobarse con Expo Go en el equipo de clase.
