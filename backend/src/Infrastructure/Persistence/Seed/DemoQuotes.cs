using Application.Features.Quotes;

using Domain.Customers;
using Domain.Pricing;
using Domain.Quotes;
using Domain.Users;

namespace Infrastructure.Persistence.Seed;

internal static class DemoQuotes
{
    public static IEnumerable<(Quote Quote, Customer Customer, bool Issue)> CreateDrafts(RateBook rateBook, IReadOnlyList<Customer> customers, DateTimeOffset now)
    {
        var materials = rateBook.MaterialRates.Select(m => m.Material).ToDictionary(m => m.Name, m => m.Id);
        var charges = rateBook.ChargeRates.ToDictionary(c => c.Name, c => c.Id);

        QuoteLine Line(string description, string material, int quantity, decimal width, decimal height, params string[] finishes) =>
            new(description, materials[material], quantity, width, height, [.. finishes.Select(f => charges[f])]);

        var specs = new (int Customer, QuoteLine[] Lines, PricingTerms Terms, bool Issue)[]
        {
            (0, [Line("Etiqueta frontal granola 500 g", "Couché brillante 80 g", 20000, 90, 60, "Laminado brillante"), Line("Etiqueta posterior granola", "Couché mate 80 g", 20000, 90, 40)], new(PricingMode.Markup, 35, 0), true),
            (1, [Line("Etiqueta botella IPA 330 ml", "Polipropileno blanco", 50000, 70, 95, "Barniz UV sectorizado", "Hot stamping")], new(PricingMode.Margin, 28, 5), true),
            (2, [Line("Etiqueta frasco jarabe 120 ml", "Polipropileno transparente", 15000, 60, 45, "Troquel nuevo")], new(PricingMode.Markup, 30, 0), false),
            (3, [Line("Etiqueta crema corporal", "Vinil metalizado", 8000, 50, 50, "Laminado brillante")], new(PricingMode.Markup, 40, 0), false),
            (5, [Line("Etiqueta logística 100×150", "Térmico directo", 100000, 100, 150)], new(PricingMode.Margin, 18, 3), true)
        };

        foreach (var (customerIndex, lines, terms, issue) in specs)
        {
            var customer = customers[customerIndex];
            var quote = new Quote(customer.Id, now);
            quote.UpdateDraft(lines, terms, now);

            yield return (quote, customer, issue);
        }
    }

    public static void Issue(Quote quote, Customer customer, RateBook rateBook, User issuer, DateTimeOffset now)
    {
        var calculation = QuoteCalculator.Calculate(quote.Lines, quote.Terms, rateBook);
        var snapshot = QuoteSnapshot.Create(quote, customer, rateBook, calculation, issuer.FullName, now);
        quote.Issue(calculation.Total, snapshot.Serialize(), issuer.Id, now);
    }
}
