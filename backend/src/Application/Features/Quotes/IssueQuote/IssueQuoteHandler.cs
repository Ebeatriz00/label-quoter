using Application.Abstractions;
using Application.Features.Quotes.GetQuote;
using Application.Features.RateBooks;

using Domain.Pricing;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Quotes.IssueQuote;

public sealed class IssueQuoteHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    public async Task<VersionSummary> Handle(Guid id, CancellationToken cancellationToken)
    {
        var quote = await db.GetQuoteAsync(id, cancellationToken);
        var customer = await db.GetCustomerAsync(quote.CustomerId, cancellationToken);
        var rateBook = await db.GetActiveRateBookAsync(timeProvider.Today(), cancellationToken);
        var issuedBy = await db.Users.Where(u => u.Id == currentUser.Id).Select(u => u.FullName).SingleAsync(cancellationToken);
        var now = timeProvider.GetUtcNow();

        var calculation = QuoteCalculator.Calculate(quote.Lines, quote.Terms, rateBook);
        var snapshot = QuoteSnapshot.Create(quote, customer, rateBook, calculation, issuedBy, now);
        var version = quote.Issue(calculation.Total, snapshot.Serialize(), currentUser.Id, now);

        await db.SaveChangesAsync(cancellationToken);
        return new VersionSummary(version.Number, version.Total, version.IssuedAt);
    }
}
