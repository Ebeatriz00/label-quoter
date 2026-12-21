# 0004 · Snapshot inmutable por versión emitida

**Estado:** aceptada

## Contexto
Una cotización emitida debe reproducirse exactamente aunque luego cambien tarifas, clientes o reglas.

## Decisión
- Al emitir se guarda en `quote_versions.snapshot` (`jsonb`) el cliente, el tarifario usado, las entradas y el resultado completo del cálculo.
- El detalle y el PDF de una versión emitida se construyen solo desde ese snapshot.
- Los borradores siempre se calculan con el tarifario vigente.
- Editar una cotización emitida exige crear una revisión; la siguiente emisión genera la versión `n + 1`.

## Consecuencias
- Reproducibilidad total y auditoría simple.
- El snapshot duplica datos; para el volumen de una imprenta es irrelevante.
