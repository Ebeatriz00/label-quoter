namespace Application.Features.Quotes.ListQuotes;

public sealed record QuoteSummary(Guid Id, string Code, string CustomerName, string Status, int Versions, decimal? LastIssuedTotal, DateTimeOffset UpdatedAt);
