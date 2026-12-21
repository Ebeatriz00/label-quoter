using Domain.Common;
using Domain.Quotes;

namespace Domain.Pricing;

public static class QuoteCalculator
{
    public static QuoteCalculation Calculate(IReadOnlyList<QuoteLine> lines, PricingTerms terms, RateBook rateBook)
    {
        var lineResults = lines.Select(line => CalculateLine(line, rateBook)).ToList();
        var linesCost = lineResults.Sum(l => l.Cost);
        var quoteCharges = ChargeCalculator.Apply(
            rateBook.ChargesFor(ChargeScope.Quote, []),
            linesCost,
            new ChargeBasis(LinesCost: linesCost));

        var cost = quoteCharges.Cost;
        var price = lines.Count == 0 ? 0 : terms.PriceFor(cost);
        var discount = Rounding.Money(price * terms.DiscountPercent / 100);
        var netPrice = price - discount;
        var tax = Rounding.Money(netPrice * rateBook.TaxPercent / 100);

        return new QuoteCalculation(
            WithPrices(lineResults, price),
            quoteCharges.Charges,
            linesCost,
            quoteCharges.DirectSubtotal,
            cost,
            price,
            discount,
            netPrice,
            rateBook.TaxPercent,
            tax,
            netPrice + tax,
            cost == 0 ? 0 : Rounding.Money((netPrice - cost) / cost * 100),
            netPrice == 0 ? 0 : Rounding.Money((netPrice - cost) / netPrice * 100));
    }

    private static LineCalculation CalculateLine(QuoteLine line, RateBook rateBook)
    {
        var rate = rateBook.RateFor(line.MaterialId);
        var consumption = MaterialConsumption.For(line, rateBook.Waste);
        var materialCost = Rounding.Money(consumption.BillableSquareMeters * rate.CostPerSquareMeter);
        var charges = ChargeCalculator.Apply(
            rateBook.ChargesFor(ChargeScope.Line, line.OptionalChargeIds),
            materialCost,
            new ChargeBasis(line.Quantity, consumption.NetSquareMeters, consumption.BillableSquareMeters, materialCost));

        return new LineCalculation(
            line.Id,
            line.Description,
            rate.Material.Name,
            line.Quantity,
            consumption.NetSquareMeters,
            consumption.BaseSquareMeters,
            consumption.BillableSquareMeters,
            line.ManualSquareMeters is not null,
            materialCost,
            charges.Charges,
            charges.DirectSubtotal,
            charges.Cost,
            0,
            0);
    }

    private static List<LineCalculation> WithPrices(List<LineCalculation> lines, decimal totalPrice)
    {
        var prices = PriceDistribution.Proportional(totalPrice, [.. lines.Select(l => l.Cost)]);

        return [.. lines.Select((line, i) => line with
        {
            Price = prices[i],
            UnitPrice = Math.Round(prices[i] / line.Quantity, 4, MidpointRounding.AwayFromZero)
        })];
    }
}
