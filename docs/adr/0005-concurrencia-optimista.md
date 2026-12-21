# 0005 · Concurrencia optimista con `xmin`

**Estado:** aceptada

## Contexto
Dos usuarios pueden editar o emitir la misma cotización a la vez.

## Decisión
- La columna de sistema `xmin` de PostgreSQL es el token de concurrencia del agregado `Quote`.
- Un índice único `(quote_id, number)` impide dos versiones con el mismo número.
- Un conflicto responde `409 Conflict` con `ProblemDetails`.

## Consecuencias
- Sin bloqueos ni columnas extra.
- El cliente debe recargar y reintentar ante un `409`.
