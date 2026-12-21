using Domain.Pricing;

namespace Application.Features.RateBooks.GetActiveRateBook;

public sealed record MaterialOption(Guid Id, string Name, string Category, decimal? CostPerSquareMeter);

public sealed record ChargeOption(Guid Id, string Name, string Scope, string Method, bool IsOptional, decimal? Amount, decimal? Minimum);

public sealed record RateBookResponse(
    string Name,
    DateOnly ValidFrom,
    decimal TaxPercent,
    WastePolicy? Waste,
    IReadOnlyList<MaterialOption> Materials,
    IReadOnlyList<ChargeOption> Charges)
{
    public static RateBookResponse From(RateBook rateBook, bool canSeeCosts) => new(
        rateBook.Name,
        rateBook.ValidFrom,
        rateBook.TaxPercent,
        canSeeCosts ? rateBook.Waste : null,
        [.. rateBook.MaterialRates
            .OrderBy(m => m.Material.Name)
            .Select(m => new MaterialOption(m.MaterialId, m.Material.Name, m.Material.Category, canSeeCosts ? m.CostPerSquareMeter : null))],
        [.. rateBook.ChargeRates
            .Where(c => canSeeCosts || c.IsOptional)
            .OrderBy(c => c.Scope).ThenBy(c => c.Name)
            .Select(c => new ChargeOption(
                c.Id,
                c.Name,
                c.Scope.ToString(),
                c.Method.ToString(),
                c.IsOptional,
                canSeeCosts ? c.Amount : null,
                canSeeCosts ? c.Minimum : null))]);
}
