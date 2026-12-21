using Domain.Common;
using Domain.Quotes;

namespace Domain.Pricing;

internal sealed record MaterialConsumption(decimal NetSquareMeters, decimal BaseSquareMeters, decimal BillableSquareMeters)
{
    private const decimal SquareMillimetersPerSquareMeter = 1_000_000;

    public static MaterialConsumption For(QuoteLine line, WastePolicy waste)
    {
        var net = Area(line.WidthMm, line.HeightMm, line.Quantity);

        if (line.ManualSquareMeters is { } manual)
        {
            return new MaterialConsumption(net, manual, manual);
        }

        var baseArea = Area(line.WidthMm + waste.GapMm, line.HeightMm + waste.GapMm, line.Quantity);
        var withWaste = baseArea + waste.FixedSquareMeters + baseArea * waste.Percent / 100;

        return new MaterialConsumption(net, baseArea, Rounding.Quantity(Math.Max(withWaste, waste.MinimumSquareMeters)));
    }

    private static decimal Area(decimal widthMm, decimal heightMm, int quantity) =>
        Rounding.Quantity(widthMm * heightMm * quantity / SquareMillimetersPerSquareMeter);
}
