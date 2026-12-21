using Application.Abstractions;
using Application.Features.Customers;
using Application.Features.RateBooks;

using Domain.Pricing;
using Domain.Quotes;
using Domain.Users;

namespace Application.Features.Quotes.GetQuote;

public sealed class GetQuoteHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    public async Task<QuoteDetailResponse> Handle(Guid id, CancellationToken cancellationToken)
    {
        var quote = await db.GetQuoteAsync(id, cancellationToken);
        var customer = await db.GetCustomerAsync(quote.CustomerId, cancellationToken);
        var calculation = await CalculationFor(quote, cancellationToken);
        var canSeeCosts = currentUser.Role.CanSeeCosts();

        return new QuoteDetailResponse(
            quote.Id,
            quote.Code,
            quote.Status,
            CustomerResponse.From(customer),
            quote.Terms,
            [.. quote.Lines.Select(DraftLine.From)],
            CalculationResponse.From(calculation, canSeeCosts),
            [.. quote.Versions.OrderByDescending(v => v.Number).Select(v => new VersionSummary(v.Number, v.Total, v.IssuedAt))],
            quote.Status == QuoteStatus.Draft && currentUser.Role.CanIssueQuotes(),
            canSeeCosts);
    }

    private async Task<QuoteCalculation> CalculationFor(Quote quote, CancellationToken cancellationToken)
    {
        if (quote.Status == QuoteStatus.Issued)
        {
            return QuoteSnapshot.Deserialize(quote.Versions.MaxBy(v => v.Number)!.Snapshot).Calculation;
        }

        var rateBook = await db.GetActiveRateBookAsync(timeProvider.Today(), cancellationToken);
        return QuoteCalculator.Calculate(quote.Lines, quote.Terms, rateBook);
    }
}
