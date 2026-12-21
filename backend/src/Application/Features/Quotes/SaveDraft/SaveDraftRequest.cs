using Domain.Quotes;

namespace Application.Features.Quotes.SaveDraft;

public sealed record SaveDraftRequest(IReadOnlyList<DraftLine> Lines, PricingMode Mode, decimal Value, decimal DiscountPercent);
