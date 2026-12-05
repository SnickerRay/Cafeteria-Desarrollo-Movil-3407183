# Reto final — Bruma Cafe

Proyecto personalizado para el rescate de la app de cafetería.

## Dominio y modelo

- Entidad: `Bebida`
- Colección API: `/bebidas`
- Campos: `nombre`, `descripcion`, `precio`, `tipo`
- Categorías: `caliente`, `frio`, `postre`

## Cómo ejecutar

Abre tres terminales desde la carpeta `reto-final`.

**Terminal 1 — API local**

```powershell
node reto.mjs api
```

**Terminal 2 — aplicación web**

```powershell
cd partida
pnpm install
pnpm web
```

Abre `http://localhost:8081`.

**Terminal 3 — verificador**

```powershell
node reto.mjs verificar
```

Credenciales de la ficha generada:

- Usuario: `capitan`
- Contraseña: `rescate-47f9`
- API: `http://localhost:4784`

## Pruebas funcionales que debes completar

1. Abrir dos bebidas diferentes desde la lista para que la API registre dos detalles distintos.
2. Crear una bebida válida desde la pestaña Nuevo y comprobar respuesta 201.
3. Marcar favoritos, recargar con F5 y comprobar que persisten.
4. Ejecutar `node reto.mjs expirar` y volver a navegar para comprobar refresh y reintento.
5. Cuando las misiones 5 y 8 estén superadas, ejecutar `node reto.mjs jefe` y usar la app hasta resistir el ataque.
6. Ejecutar `node reto.mjs verificar` después de cada bloque.
7. Completar la bitácora con observaciones y datos de las bebidas que realmente creaste/probaste.
8. Solo al finalizar, generar `node reto.mjs informe` y validar el sello con `node reto.mjs sello informe-bruma-cafe.md`.

No edites `partida/src/config.ts` ni `partida/.reto/`: el generador y el verificador dependen de esos archivos.
