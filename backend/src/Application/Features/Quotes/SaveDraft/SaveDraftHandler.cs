using Application.Abstractions;
using Application.Features.RateBooks;

using Domain.Common;
using Domain.Pricing;
using Domain.Quotes;

namespace Application.Features.Quotes.SaveDraft;

public sealed class SaveDraftHandler(IAppDbContext db, TimeProvider timeProvider)
{
    public async Task Handle(Guid id, SaveDraftRequest request, CancellationToken cancellationToken)
    {
        var quote = await db.GetQuoteAsync(id, cancellationToken);
        var rateBook = await db.GetActiveRateBookAsync(timeProvider.Today(), cancellationToken);
        var lines = request.Lines.Select(l => l.ToDomain()).ToList();
        var terms = new PricingTerms(request.Mode, request.Value, request.DiscountPercent);

        EnsureOptionalChargesExist(lines, rateBook);
        QuoteCalculator.Calculate(lines, terms, rateBook);

        quote.UpdateDraft(lines, terms, timeProvider.GetUtcNow());
        await db.SaveChangesAsync(cancellationToken);
    }

    private static void EnsureOptionalChargesExist(IEnumerable<QuoteLine> lines, RateBook rateBook)
    {
        var optional = rateBook.ChargeRates.Where(c => c.IsOptional).Select(c => c.Id).ToHashSet();
        if (lines.SelectMany(l => l.OptionalChargeIds).Any(id => !optional.Contains(id)))
        {
            throw new DomainException("One or more finishes are not available in the active rate book.");
        }
    }
}
