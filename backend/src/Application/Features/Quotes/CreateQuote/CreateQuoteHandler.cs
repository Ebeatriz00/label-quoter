using Application.Abstractions;

using Domain.Quotes;

namespace Application.Features.Quotes.CreateQuote;

public sealed class CreateQuoteHandler(IAppDbContext db, TimeProvider timeProvider)
{
    public async Task<CreateQuoteResponse> Handle(CreateQuoteRequest request, CancellationToken cancellationToken)
    {
        var customer = await db.GetCustomerAsync(request.CustomerId, cancellationToken);
        var quote = new Quote(customer.Id, timeProvider.GetUtcNow());

        db.Quotes.Add(quote);
        await db.SaveChangesAsync(cancellationToken);

        return new CreateQuoteResponse(quote.Id, quote.Code);
    }
}
