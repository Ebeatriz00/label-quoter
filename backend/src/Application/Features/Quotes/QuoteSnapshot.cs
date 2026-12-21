using System.Text.Json;
using System.Text.Json.Serialization;

using Domain.Customers;
using Domain.Pricing;
using Domain.Quotes;

namespace Application.Features.Quotes;

public sealed record CustomerSnapshot(string Name, string TaxId, string? Email);

public sealed record LineSnapshot(string Description, string MaterialName, int Quantity, decimal WidthMm, decimal HeightMm, IReadOnlyList<string> Finishes);

public sealed record QuoteSnapshot(
    string Code,
    int Version,
    DateTimeOffset IssuedAt,
    string IssuedBy,
    CustomerSnapshot Customer,
    string RateBookName,
    PricingTerms Terms,
    IReadOnlyList<LineSnapshot> Lines,
    QuoteCalculation Calculation)
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter() }
    };

    public static QuoteSnapshot Create(Quote quote, Customer customer, RateBook rateBook, QuoteCalculation calculation, string issuedBy, DateTimeOffset issuedAt)
    {
        var chargeNames = rateBook.ChargeRates.ToDictionary(c => c.Id, c => c.Name);
        var lines = quote.Lines.Zip(calculation.Lines, (line, result) => new LineSnapshot(
            line.Description,
            result.MaterialName,
            line.Quantity,
            line.WidthMm,
            line.HeightMm,
            [.. line.OptionalChargeIds.Select(id => chargeNames[id])]));

        return new QuoteSnapshot(
            quote.Code,
            quote.Versions.Count + 1,
            issuedAt,
            issuedBy,
            new CustomerSnapshot(customer.Name, customer.TaxId, customer.Email),
            rateBook.Name,
            quote.Terms,
            [.. lines],
            calculation);
    }

    public static QuoteSnapshot Deserialize(string json) => JsonSerializer.Deserialize<QuoteSnapshot>(json, JsonOptions)!;

    public string Serialize() => JsonSerializer.Serialize(this, JsonOptions);
}
