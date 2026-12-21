using Domain.Quotes;

namespace Application.Features.Quotes;

public sealed record DraftLine(
    string Description,
    Guid MaterialId,
    int Quantity,
    decimal WidthMm,
    decimal HeightMm,
    IReadOnlyList<Guid> OptionalChargeIds,
    decimal? ManualSquareMeters,
    string? ManualReason)
{
    public static DraftLine From(QuoteLine line) => new(
        line.Description,
        line.MaterialId,
        line.Quantity,
        line.WidthMm,
        line.HeightMm,
        line.OptionalChargeIds,
        line.ManualSquareMeters,
        line.ManualReason);

    public QuoteLine ToDomain() =>
        new(Description, MaterialId, Quantity, WidthMm, HeightMm, OptionalChargeIds, ManualSquareMeters, ManualReason);
}
