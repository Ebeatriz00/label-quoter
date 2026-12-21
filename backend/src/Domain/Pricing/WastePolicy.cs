using Domain.Common;

namespace Domain.Pricing;

public sealed record WastePolicy
{
    public WastePolicy(decimal gapMm, decimal fixedSquareMeters, decimal percent, decimal minimumSquareMeters)
    {
        GapMm = Guard.NotNegative(gapMm, nameof(GapMm));
        FixedSquareMeters = Guard.NotNegative(fixedSquareMeters, nameof(FixedSquareMeters));
        Percent = Guard.NotNegative(percent, nameof(Percent));
        MinimumSquareMeters = Guard.NotNegative(minimumSquareMeters, nameof(MinimumSquareMeters));
    }

    public decimal GapMm { get; init; }
    public decimal FixedSquareMeters { get; init; }
    public decimal Percent { get; init; }
    public decimal MinimumSquareMeters { get; init; }
}
