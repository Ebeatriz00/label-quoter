using Domain.Common;

namespace Domain.Pricing;

internal sealed record ChargeBasis(
    decimal Quantity = 0,
    decimal NetSquareMeters = 0,
    decimal BillableSquareMeters = 0,
    decimal MaterialCost = 0,
    decimal LinesCost = 0,
    decimal DirectSubtotal = 0);

internal sealed record ChargeBreakdown(IReadOnlyList<ChargeAmount> Charges, decimal DirectSubtotal, decimal Cost);

internal static class ChargeCalculator
{
    public static ChargeBreakdown Apply(IEnumerable<ChargeRate> rates, decimal startingCost, ChargeBasis basis)
    {
        var charges = rates.ToList();
        var direct = charges.Where(c => !c.IsPercentage).Select(c => Amount(c, basis)).ToList();
        var directSubtotal = startingCost + direct.Sum(c => c.Amount);
        var percentBasis = basis with { DirectSubtotal = directSubtotal };
        var percentages = charges.Where(c => c.IsPercentage).Select(c => Amount(c, percentBasis)).ToList();

        return new ChargeBreakdown([.. direct, .. percentages], directSubtotal, directSubtotal + percentages.Sum(c => c.Amount));
    }

    private static ChargeAmount Amount(ChargeRate rate, ChargeBasis basis)
    {
        var raw = rate.Method switch
        {
            ChargeMethod.Fixed => rate.Amount,
            ChargeMethod.PerThousandLabels => basis.Quantity / 1000 * rate.Amount,
            ChargeMethod.PerNetSquareMeter => basis.NetSquareMeters * rate.Amount,
            ChargeMethod.PerBillableSquareMeter => basis.BillableSquareMeters * rate.Amount,
            ChargeMethod.PercentOfMaterialCost => basis.MaterialCost * rate.Amount / 100,
            ChargeMethod.PercentOfLinesCost => basis.LinesCost * rate.Amount / 100,
            ChargeMethod.PercentOfDirectSubtotal => basis.DirectSubtotal * rate.Amount / 100,
            _ => throw new DomainException($"Unsupported charge method {rate.Method}.")
        };

        return new ChargeAmount(rate.Id, rate.Name, Rounding.Money(Math.Max(raw, rate.Minimum)));
    }
}
