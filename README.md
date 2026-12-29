# Rotula · Cotizador de etiquetas adhesivas

Cotizador para imprentas de etiquetas: especificación del trabajo, consumo facturable de material, tarifarios, costos por línea y por cotización, precio por recargo o margen, descuento, IGV y versiones emitidas inmutables con PDF.

> Demo de portafolio con datos ficticios, construida desde cero a partir de un documento funcional propio.

**Demo:** https://label-quoter.erika-fasanando.com · **API:** https://api-label-quoter.erika-fasanando.com/scalar

| Usuario | Rol | Puede |
|---|---|---|
| `user@demo.com` | Vendedor | Crear y editar borradores. No ve costos ni márgenes. |
| `approver@demo.com` | Aprobador | Todo lo anterior, ver costos y emitir versiones. |
| `admin@demo.com` | Administrador | Igual que aprobador. |

Contraseña: `Demo123!`

![Editor con la etiqueta a escala sobre la mesa de corte](docs/screenshots/editor.png)

<img src="docs/screenshots/editor-mobile.png" alt="El mismo editor en móvil" width="280">

## Qué muestra

- **Mesa de corte a escala:** la etiqueta se redimensiona arrastrando sus bordes, junto a una moneda de S/ 1, y refleja material y acabados.
- **Precio al instante:** el borrador se guarda solo y el total se recalcula en el backend.
- **Buscador global** con `Ctrl K` para saltar a cotizaciones, clientes y páginas.

- **Motor de cálculo en el dominio**, puro y cubierto por pruebas unitarias.
- **Versiones inmutables:** al emitir se congela un snapshot JSON (cliente, tarifas, entradas y resultado). Los cambios posteriores del tarifario no alteran lo emitido.
- **Permisos en el backend:** los costos se eliminan de la respuesta para el rol vendedor; no se ocultan solo en la interfaz.
- **Concurrencia optimista** con `xmin` de PostgreSQL y un índice único por `(cotización, versión)`.
- **PDF** generado desde el snapshot, no desde datos vivos.

## Reglas de cálculo

Por línea:

1. Área neta = ancho × alto × cantidad.
2. Consumo base = (ancho + separación) × (alto + separación) × cantidad.
3. Consumo facturable = máx(base + merma fija + base × merma %, consumo mínimo). En modo manual se usa el valor ingresado, con motivo obligatorio, sin merma ni mínimo.
4. Material = consumo facturable × costo m².
5. Cargos directos (fijo, por millar, por m² neto o facturable), cada uno con su mínimo.
6. Subtotal directo = material + cargos directos.
7. Porcentajes calculados en paralelo sobre el material o el subtotal directo, sin capitalizarse entre sí.

Por cotización: costo de líneas → cargos directos de cotización → porcentajes sobre costo de líneas o subtotal directo → precio por recargo, margen o monto manual → reparto proporcional a las líneas (la diferencia de redondeo va a la última línea) → descuento → IGV.

## Arquitectura

```mermaid
flowchart LR
    Web[React SPA] -->|JWT| Api
    subgraph Backend [.NET 10]
        Api --> Infrastructure
        Infrastructure --> Application
        Application --> Domain
    end
    Infrastructure --> DB[(PostgreSQL)]
    Infrastructure --> PDF[QuestPDF]
```

```
backend/src/Domain
  Pricing/        QuoteCalculator, ChargeCalculator, MaterialConsumption, PriceDistribution
  Quotes/         Quote (agregado), QuoteLine, QuoteVersion, PricingTerms
backend/src/Application/Features
  Quotes/         ListQuotes, CreateQuote, GetQuote, SaveDraft, IssueQuote, ReviseQuote, DownloadQuotePdf
  Customers/      ListCustomers, CreateCustomer
  RateBooks/      GetActiveRateBook
frontend/src/features
  quotes/         api, hooks, esquema del formulario y componentes
  customers/  rate-book/  auth/
```

Decisiones en [`docs/adr`](docs/adr).

## Ejecutar en local

```bash
docker compose up -d db
cd backend && dotnet run --project src/Api
cd frontend && cp .env.example .env && pnpm install && pnpm dev
```

Con un PostgreSQL propio: `dotnet user-secrets set ConnectionStrings:Database "<cadena>" --project backend/src/Api`.

## Pruebas

```bash
cd backend && dotnet test
cd frontend && pnpm test
```

- `Domain.Tests`: consumo, merma, mínimos, porcentajes sin capitalizar, alcance de cargos, precio por modo, descuento antes de IGV, reparto de precios, inmutabilidad y revisiones.
- `Api.Tests`: flujo completo contra PostgreSQL real (permisos por rol, emisión, edición rechazada tras emitir, revisión y PDF).
