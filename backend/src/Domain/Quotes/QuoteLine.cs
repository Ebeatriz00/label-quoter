using Domain.Common;

namespace Domain.Quotes;

public sealed class QuoteLine
{
    private QuoteLine()
    {
    }

    public QuoteLine(
        string description,
        Guid materialId,
        int quantity,
        decimal widthMm,
        decimal heightMm,
        IReadOnlyCollection<Guid> optionalChargeIds,
        decimal? manualSquareMeters = null,
        string? manualReason = null)
    {
        if (manualSquareMeters is not null && string.IsNullOrWhiteSpace(manualReason))
        {
            throw new DomainException("Manual consumption requires a reason.");
        }

        Id = Guid.CreateVersion7();
        Description = Guard.Required(description, nameof(Description));
        MaterialId = materialId;
        Quantity = (int)Guard.Positive(quantity, nameof(Quantity));
        WidthMm = Guard.Positive(widthMm, nameof(WidthMm));
        HeightMm = Guard.Positive(heightMm, nameof(HeightMm));
        OptionalChargeIds = [.. optionalChargeIds.Distinct()];
        ManualSquareMeters = manualSquareMeters is null ? null : Guard.Positive(manualSquareMeters.Value, nameof(ManualSquareMeters));
        ManualReason = manualSquareMeters is null ? null : manualReason!.Trim();
    }

    public Guid Id { get; private set; }
    public int Position { get; internal set; }
    public string Description { get; private set; } = string.Empty;
    public Guid MaterialId { get; private set; }
    public int Quantity { get; private set; }
    public decimal WidthMm { get; private set; }
    public decimal HeightMm { get; private set; }
    public List<Guid> OptionalChargeIds { get; private set; } = [];
    public decimal? ManualSquareMeters { get; private set; }
    public string? ManualReason { get; private set; }
}
