using Domain.Pricing;
using Domain.Quotes;

namespace Domain.Tests.Pricing;

public sealed class QuoteCalculatorTests
{
    private static QuoteLine Line(RateBookBuilder rates, int quantity = 1000, decimal? manual = null, params Guid[] optional) =>
        new("Etiqueta", rates.Material.Id, quantity, 100, 100, optional, manual, manual is null ? null : "Medido en planta");

    private static QuoteCalculation Calculate(RateBookBuilder rates, PricingTerms terms, params QuoteLine[] lines) =>
        QuoteCalculator.Calculate(lines, terms, rates.Build());

    [Fact]
    public void Applies_gap_waste_and_material_minimum_in_calculated_mode()
    {
        var rates = new RateBookBuilder(new WastePolicy(gapMm: 0, fixedSquareMeters: 1, percent: 10, minimumSquareMeters: 0));

        var line = Calculate(rates, PricingTerms.Default, Line(rates)).Lines.Single();

        Assert.Equal(10m, line.NetSquareMeters);
        Assert.Equal(12m, line.BillableSquareMeters);
        Assert.Equal(24m, line.MaterialCost);
    }

    [Fact]
    public void Uses_minimum_consumption_when_waste_result_is_lower()
    {
        var rates = new RateBookBuilder(new WastePolicy(0, 0, 0, minimumSquareMeters: 50));

        Assert.Equal(50m, Calculate(rates, PricingTerms.Default, Line(rates)).Lines.Single().BillableSquareMeters);
    }

    [Fact]
    public void Manual_consumption_skips_waste_and_minimum()
    {
        var rates = new RateBookBuilder(new WastePolicy(3, 5, 10, 50));

        var line = Calculate(rates, PricingTerms.Default, Line(rates, manual: 7)).Lines.Single();

        Assert.True(line.IsManualConsumption);
        Assert.Equal(7m, line.BillableSquareMeters);
    }

    [Fact]
    public void Percentages_use_direct_bases_without_compounding()
    {
        var rates = new RateBookBuilder()
            .With(new ChargeRate("Preparación", ChargeScope.Line, ChargeMethod.Fixed, 30))
            .With(new ChargeRate("Merma tinta", ChargeScope.Line, ChargeMethod.PercentOfMaterialCost, 50))
            .With(new ChargeRate("Overhead", ChargeScope.Line, ChargeMethod.PercentOfDirectSubtotal, 10));

        var line = Calculate(rates, PricingTerms.Default, Line(rates)).Lines.Single();

        Assert.Equal(20m, line.MaterialCost);
        Assert.Equal(50m, line.DirectSubtotal);
        Assert.Equal([30m, 10m, 5m], line.Charges.Select(c => c.Amount));
        Assert.Equal(65m, line.Cost);
    }

    [Fact]
    public void Charge_minimum_replaces_lower_amounts()
    {
        var rates = new RateBookBuilder().With(new ChargeRate("Rebobinado", ChargeScope.Line, ChargeMethod.PerThousandLabels, 1, minimum: 15));

        Assert.Equal(15m, Calculate(rates, PricingTerms.Default, Line(rates)).Lines.Single().Charges.Single().Amount);
    }

    [Fact]
    public void Optional_charges_apply_only_when_selected()
    {
        var laminate = new ChargeRate("Laminado", ChargeScope.Line, ChargeMethod.PerNetSquareMeter, 1, isOptional: true);
        var rates = new RateBookBuilder().With(laminate);

        var result = Calculate(rates, PricingTerms.Default, Line(rates), Line(rates, optional: laminate.Id));

        Assert.Empty(result.Lines[0].Charges);
        Assert.Equal(10m, result.Lines[1].Charges.Single().Amount);
    }

    [Fact]
    public void Quote_charges_are_applied_once_on_top_of_lines()
    {
        var rates = new RateBookBuilder()
            .With(new ChargeRate("Gestión", ChargeScope.Quote, ChargeMethod.Fixed, 10))
            .With(new ChargeRate("Administración", ChargeScope.Quote, ChargeMethod.PercentOfLinesCost, 10));

        var result = Calculate(rates, PricingTerms.Default, Line(rates), Line(rates));

        Assert.Equal(40m, result.LinesCost);
        Assert.Equal(54m, result.Cost);
    }

    [Theory]
    [InlineData(PricingMode.Markup, 25, 125)]
    [InlineData(PricingMode.Margin, 20, 125)]
    [InlineData(PricingMode.Manual, 300, 300)]
    public void Computes_price_from_pricing_mode(PricingMode mode, decimal value, decimal expectedPrice)
    {
        var rates = new RateBookBuilder().With(new ChargeRate("Base", ChargeScope.Line, ChargeMethod.Fixed, 80));

        Assert.Equal(expectedPrice, Calculate(rates, new PricingTerms(mode, value, 0), Line(rates)).Price);
    }

    [Fact]
    public void Markup_and_margin_are_reported_from_net_price()
    {
        var rates = new RateBookBuilder().With(new ChargeRate("Base", ChargeScope.Line, ChargeMethod.Fixed, 80));

        var result = Calculate(rates, new PricingTerms(PricingMode.Markup, 25, 0), Line(rates));

        Assert.Equal(25m, result.MarkupPercent);
        Assert.Equal(20m, result.MarginPercent);
    }

    [Fact]
    public void Discount_is_applied_before_tax_and_lowers_profitability()
    {
        var rates = new RateBookBuilder().With(new ChargeRate("Base", ChargeScope.Line, ChargeMethod.Fixed, 80));

        var result = Calculate(rates, new PricingTerms(PricingMode.Manual, 200, 10), Line(rates));

        Assert.Equal(20m, result.Discount);
        Assert.Equal(180m, result.NetPrice);
        Assert.Equal(32.4m, result.Tax);
        Assert.Equal(212.4m, result.Total);
        Assert.Equal(80m, result.MarkupPercent);
    }

    [Fact]
    public void Line_prices_add_up_to_quote_price()
    {
        var rates = new RateBookBuilder().With(new ChargeRate("Gestión", ChargeScope.Quote, ChargeMethod.Fixed, 10));

        var result = Calculate(rates, new PricingTerms(PricingMode.Manual, 100, 0), Line(rates), Line(rates), Line(rates));

        Assert.Equal(100m, result.Lines.Sum(l => l.Price));
        Assert.Equal(0.0333m, result.Lines[0].UnitPrice);
    }
}
