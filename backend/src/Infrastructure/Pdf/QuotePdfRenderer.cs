using System.Globalization;

using Application.Abstractions;
using Application.Features.Quotes;

using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace Infrastructure.Pdf;

internal sealed class QuotePdfRenderer : IQuotePdfRenderer
{
    private static readonly CultureInfo Peru = CultureInfo.GetCultureInfo("es-PE");
    private const string Brand = "#2F6FED";

    static QuotePdfRenderer() => QuestPDF.Settings.License = LicenseType.Community;

    public byte[] Render(QuoteSnapshot snapshot) =>
        Document.Create(container => container.Page(page =>
        {
            page.Size(PageSizes.A4);
            page.Margin(36);
            page.DefaultTextStyle(x => x.FontSize(9));
            page.Header().Element(c => Header(c, snapshot));
            page.Content().PaddingVertical(16).Column(column =>
            {
                column.Spacing(16);
                column.Item().Element(c => Customer(c, snapshot.Customer));
                column.Item().Element(c => Lines(c, snapshot));
                column.Item().AlignRight().Width(220).Element(c => Totals(c, snapshot));
            });
            page.Footer().AlignCenter().Text("Documento de demostración con datos ficticios · Rotula").FontSize(7).FontColor(Colors.Grey.Medium);
        })).GeneratePdf();

    private static void Header(IContainer container, QuoteSnapshot snapshot) =>
        container.Row(row =>
        {
            row.RelativeItem().Column(c =>
            {
                c.Item().Text("Rotula").FontSize(20).Bold().FontColor(Brand);
                c.Item().Text("Etiquetas adhesivas a medida").FontColor(Colors.Grey.Darken1);
            });
            row.ConstantItem(180).AlignRight().Column(c =>
            {
                c.Item().AlignRight().Text($"Cotización {snapshot.Code}").FontSize(12).Bold();
                c.Item().AlignRight().Text($"Versión {snapshot.Version}");
                c.Item().AlignRight().Text($"Emitida: {snapshot.IssuedAt.ToString("dd/MM/yyyy", Peru)}");
                c.Item().AlignRight().Text($"Por: {snapshot.IssuedBy}");
            });
        });

    private static void Customer(IContainer container, CustomerSnapshot customer) =>
        container.Background(Colors.Grey.Lighten4).Padding(10).Column(c =>
        {
            c.Item().Text("Cliente").Bold();
            c.Item().Text(customer.Name);
            c.Item().Text($"RUC {customer.TaxId}");
            if (customer.Email is not null)
            {
                c.Item().Text(customer.Email);
            }
        });

    private static void Lines(IContainer container, QuoteSnapshot snapshot) =>
        container.Table(table =>
        {
            table.ColumnsDefinition(columns =>
            {
                columns.RelativeColumn(4);
                columns.RelativeColumn(2);
                columns.RelativeColumn(2);
                columns.RelativeColumn(2);
                columns.RelativeColumn(2);
            });

            table.Header(header =>
            {
                foreach (var title in new[] { "Descripción", "Medida", "Cantidad", "P. unitario", "Importe" })
                {
                    header.Cell().Background(Brand).Padding(5).Text(title).FontColor(Colors.White).Bold();
                }
            });

            foreach (var (line, result) in snapshot.Lines.Zip(snapshot.Calculation.Lines))
            {
                table.Cell().Element(Cell).Column(c =>
                {
                    c.Item().Text(line.Description).Bold();
                    c.Item().Text(string.Join(" · ", [line.MaterialName, .. line.Finishes])).FontColor(Colors.Grey.Darken1);
                });
                table.Cell().Element(Cell).Text($"{line.WidthMm:0.#} × {line.HeightMm:0.#} mm");
                table.Cell().Element(Cell).AlignRight().Text(line.Quantity.ToString("N0", Peru));
                table.Cell().Element(Cell).AlignRight().Text(result.UnitPrice.ToString("N4", Peru));
                table.Cell().Element(Cell).AlignRight().Text(Money(result.Price));
            }
        });

    private static void Totals(IContainer container, QuoteSnapshot snapshot)
    {
        var calc = snapshot.Calculation;
        container.Column(c =>
        {
            TotalRow(c, "Subtotal", calc.Price);
            if (calc.Discount > 0)
            {
                TotalRow(c, $"Descuento ({snapshot.Terms.DiscountPercent:0.##}%)", -calc.Discount);
            }

            TotalRow(c, "Valor de venta", calc.NetPrice);
            TotalRow(c, $"IGV ({calc.TaxPercent:0.##}%)", calc.Tax);
            c.Item().BorderTop(1).PaddingTop(4).Row(r =>
            {
                r.RelativeItem().Text("Total").Bold().FontSize(11);
                r.RelativeItem().AlignRight().Text(Money(calc.Total)).Bold().FontSize(11);
            });
        });
    }

    private static void TotalRow(ColumnDescriptor column, string label, decimal amount) =>
        column.Item().PaddingVertical(2).Row(r =>
        {
            r.RelativeItem().Text(label);
            r.RelativeItem().AlignRight().Text(Money(amount));
        });

    private static IContainer Cell(IContainer container) =>
        container.BorderBottom(1).BorderColor(Colors.Grey.Lighten2).Padding(5);

    private static string Money(decimal amount) => $"S/ {amount.ToString("N2", Peru)}";
}
