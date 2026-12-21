using Domain.Common;
using Domain.Pricing;

namespace Domain.Tests.Pricing;

public sealed class ChargeRateTests
{
    [Theory]
    [InlineData(ChargeScope.Quote, ChargeMethod.PerBillableSquareMeter)]
    [InlineData(ChargeScope.Quote, ChargeMethod.PercentOfMaterialCost)]
    [InlineData(ChargeScope.Line, ChargeMethod.PercentOfLinesCost)]
    public void Rejects_methods_outside_their_scope(ChargeScope scope, ChargeMethod method) =>
        Assert.Throws<DomainException>(() => new ChargeRate("X", scope, method, 1));

    [Fact]
    public void Rejects_optional_quote_charges() =>
        Assert.Throws<DomainException>(() => new ChargeRate("X", ChargeScope.Quote, ChargeMethod.Fixed, 1, isOptional: true));
}
