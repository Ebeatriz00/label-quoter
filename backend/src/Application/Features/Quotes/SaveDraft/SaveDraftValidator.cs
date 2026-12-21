using Domain.Quotes;

using FluentValidation;

namespace Application.Features.Quotes.SaveDraft;

public sealed class SaveDraftValidator : AbstractValidator<SaveDraftRequest>
{
    public SaveDraftValidator()
    {
        RuleFor(x => x.Lines).NotEmpty();
        RuleForEach(x => x.Lines).SetValidator(new DraftLineValidator());
        RuleFor(x => x.Mode).IsInEnum();
        RuleFor(x => x.Value).GreaterThanOrEqualTo(0);
        RuleFor(x => x.Value).LessThan(100).When(x => x.Mode == PricingMode.Margin);
        RuleFor(x => x.DiscountPercent).InclusiveBetween(0, 100);
    }
}

public sealed class DraftLineValidator : AbstractValidator<DraftLine>
{
    public DraftLineValidator()
    {
        RuleFor(x => x.Description).NotEmpty().MaximumLength(150);
        RuleFor(x => x.MaterialId).NotEmpty();
        RuleFor(x => x.Quantity).InclusiveBetween(1, 10_000_000);
        RuleFor(x => x.WidthMm).InclusiveBetween(5, 1000);
        RuleFor(x => x.HeightMm).InclusiveBetween(5, 1000);
        RuleFor(x => x.ManualSquareMeters).GreaterThan(0).When(x => x.ManualSquareMeters is not null);
        RuleFor(x => x.ManualReason).NotEmpty().MaximumLength(250).When(x => x.ManualSquareMeters is not null);
    }
}
