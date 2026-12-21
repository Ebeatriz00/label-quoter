namespace Domain.Pricing;

public sealed record ChargeAmount(Guid ChargeId, string Name, decimal Amount);

public sealed record LineCalculation(
    Guid LineId,
    string Description,
    string MaterialName,
    int Quantity,
    decimal NetSquareMeters,
    decimal BaseSquareMeters,
    decimal BillableSquareMeters,
    bool IsManualConsumption,
    decimal MaterialCost,
    IReadOnlyList<ChargeAmount> Charges,
    decimal DirectSubtotal,
    decimal Cost,
    decimal Price,
    decimal UnitPrice);

public sealed record QuoteCalculation(
    IReadOnlyList<LineCalculation> Lines,
    IReadOnlyList<ChargeAmount> QuoteCharges,
    decimal LinesCost,
    decimal DirectSubtotal,
    decimal Cost,
    decimal Price,
    decimal Discount,
    decimal NetPrice,
    decimal TaxPercent,
    decimal Tax,
    decimal Total,
    decimal MarkupPercent,
    decimal MarginPercent);
