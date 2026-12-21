using Domain.Pricing;

namespace Domain.Tests.Pricing;

public sealed class PriceDistributionTests
{
    [Fact]
    public void Assigns_rounding_difference_to_last_positive_share()
    {
        var shares = PriceDistribution.Proportional(100, [1, 1, 1, 0]);

        Assert.Equal([33.33m, 33.33m, 33.34m, 0m], shares);
    }

    [Fact]
    public void Returns_zeros_when_there_is_no_weight() =>
        Assert.All(PriceDistribution.Proportional(100, [0, 0]), share => Assert.Equal(0m, share));
}
