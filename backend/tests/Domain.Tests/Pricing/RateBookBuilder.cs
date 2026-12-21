using Domain.Catalog;
using Domain.Pricing;

namespace Domain.Tests.Pricing;

internal sealed class RateBookBuilder
{
    private readonly RateBook rateBook;

    public RateBookBuilder(WastePolicy? waste = null, decimal taxPercent = 18)
    {
        rateBook = new RateBook("Test", new DateOnly(2026, 1, 1), taxPercent, waste ?? new WastePolicy(0, 0, 0, 0));
        Material = new Material("Couché", "Papel");
        rateBook.AddMaterialRate(new MaterialRate(Material, 2));
    }

    public Material Material { get; }

    public RateBookBuilder With(ChargeRate charge)
    {
        rateBook.AddChargeRate(charge);
        return this;
    }

    public RateBook Build() => rateBook;
}
