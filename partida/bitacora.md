# Bitácora — Bruma Cafe

## Misión 1

En Bruma Cafe, las tarjetas de bebida se organizan en una fila horizontal. El avatar centra su inicial y el contenido ocupa el espacio disponible para mantener la estrella al extremo derecho.

## Misión 2

En Bruma Cafe, la lista de bebidas usa el identificador de cada registro como clave estable. El buscador actualiza su estado con cada cambio de texto y filtra los nombres mientras escribo.

## Misión 3

En Bruma Cafe, la navegación conserva el parámetro id para abrir el detalle de una bebida. También registré la pestaña Panel del jugador para consultar el avance y las insignias del rescate.

## Misión 4

En Bruma Cafe, Zustand actualiza los ids de favoritos con arreglos nuevos. La tarjeta se suscribe al selector del store, así la estrella cambia inmediatamente sin leer una instantánea.

## Misión 5

En Bruma Cafe, TanStack Query separa la caché del detalle por id e invalida la lista después de crear una bebida. La pantalla también informa errores y permite reintentar la consulta.

> Evidencia en vivo pendiente: completar después de ejecutar la app y verificar las peticiones reales de la API.

## Misión 6

En Bruma Cafe, el formulario de bebidas conecta React Hook Form con Zod. El precio se convierte a número, los campos muestran errores y Guardar ejecuta handleSubmit antes de llamar a la API.

> Evidencia en vivo pendiente: completar después de ejecutar la app y verificar las peticiones reales de la API.

## Misión 7

En Bruma Cafe, Zustand persiste únicamente los ids de favoritos con AsyncStorage y una clave fija. La aplicación no limpia esos favoritos al iniciar, por lo que deben sobrevivir al recargar.

## Misión 8

En Bruma Cafe, Axios envía el access token con el prefijo Bearer. Cuando recibe 401 solicita tokens nuevos, los guarda y reintenta una sola vez con la misma instancia api.

> Evidencia en vivo pendiente: completar después de ejecutar la app y verificar las peticiones reales de la API.

## Misión 9

En Bruma Cafe, TanStack Query tiene tres reintentos para tolerar errores temporales del servidor. Durante el jefe final debo mantener actividad en lista y detalles para observar la recuperación automática.

> Evidencia en vivo pendiente: completar después de ejecutar la app y verificar las peticiones reales de la API.

