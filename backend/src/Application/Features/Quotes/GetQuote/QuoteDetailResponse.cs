using Application.Features.Customers;

using Domain.Quotes;

namespace Application.Features.Quotes.GetQuote;

public sealed record VersionSummary(int Number, decimal Total, DateTimeOffset IssuedAt);

public sealed record QuoteDetailResponse(
    Guid Id,
    string Code,
    QuoteStatus Status,
    CustomerResponse Customer,
    PricingTerms Terms,
    IReadOnlyList<DraftLine> Lines,
    CalculationResponse Calculation,
    IReadOnlyList<VersionSummary> Versions,
    bool CanIssue,
    bool CanSeeCosts);
