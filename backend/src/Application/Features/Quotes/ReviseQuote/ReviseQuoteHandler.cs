using Application.Abstractions;

namespace Application.Features.Quotes.ReviseQuote;

public sealed class ReviseQuoteHandler(IAppDbContext db, TimeProvider timeProvider)
{
    public async Task Handle(Guid id, CancellationToken cancellationToken)
    {
        var quote = await db.GetQuoteAsync(id, cancellationToken);
        quote.Revise(timeProvider.GetUtcNow());
        await db.SaveChangesAsync(cancellationToken);
    }
}
