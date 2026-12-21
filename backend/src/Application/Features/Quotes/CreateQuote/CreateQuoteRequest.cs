namespace Application.Features.Quotes.CreateQuote;

public sealed record CreateQuoteRequest(Guid CustomerId);

public sealed record CreateQuoteResponse(Guid Id, string Code);
