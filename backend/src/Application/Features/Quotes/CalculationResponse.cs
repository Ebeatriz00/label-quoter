using Domain.Pricing;

namespace Application.Features.Quotes;

public sealed record LineResult(
    string Description,
    string MaterialName,
    int Quantity,
    decimal NetSquareMeters,
    decimal BillableSquareMeters,
    bool IsManualConsumption,
    decimal Price,
    decimal UnitPrice,
    decimal? MaterialCost,
    IReadOnlyList<ChargeAmount>? Charges,
    decimal? Cost);

public sealed record CalculationResponse(
    IReadOnlyList<LineResult> Lines,
    IReadOnlyList<ChargeAmount>? QuoteCharges,
    decimal? Cost,
    decimal Price,
    decimal Discount,
    decimal NetPrice,
    decimal TaxPercent,
    decimal Tax,
    decimal Total,
    decimal? MarkupPercent,
    decimal? MarginPercent)
{
    public static CalculationResponse From(QuoteCalculation calculation, bool canSeeCosts) => new(
        [.. calculation.Lines.Select(l => new LineResult(
            l.Description,
            l.MaterialName,
            l.Quantity,
            l.NetSquareMeters,
            l.BillableSquareMeters,
            l.IsManualConsumption,
            l.Price,
            l.UnitPrice,
            canSeeCosts ? l.MaterialCost : null,
            canSeeCosts ? l.Charges : null,
            canSeeCosts ? l.Cost : null))],
        canSeeCosts ? calculation.QuoteCharges : null,
        canSeeCosts ? calculation.Cost : null,
        calculation.Price,
        calculation.Discount,
        calculation.NetPrice,
        calculation.TaxPercent,
        calculation.Tax,
        calculation.Total,
        canSeeCosts ? calculation.MarkupPercent : null,
        canSeeCosts ? calculation.MarginPercent : null);
}
