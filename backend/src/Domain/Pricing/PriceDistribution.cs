using Domain.Common;

namespace Domain.Pricing;

public static class PriceDistribution
{
    public static decimal[] Proportional(decimal total, IReadOnlyList<decimal> weights)
    {
        var weightSum = weights.Sum();
        if (weightSum == 0)
        {
            return new decimal[weights.Count];
        }

        var shares = weights.Select(w => Rounding.Money(total * w / weightSum)).ToArray();
        var lastPositive = Array.FindLastIndex(shares, s => s > 0);
        if (lastPositive >= 0)
        {
            shares[lastPositive] += total - shares.Sum();
        }

        return shares;
    }
}
