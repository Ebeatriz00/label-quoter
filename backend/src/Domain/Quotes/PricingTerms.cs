using Domain.Common;

namespace Domain.Quotes;

public sealed record PricingTerms
{
    public static readonly PricingTerms Default = new(PricingMode.Markup, 30, 0);

    public PricingTerms(PricingMode mode, decimal value, decimal discountPercent)
    {
        if (mode == PricingMode.Margin && value >= 100)
        {
            throw new DomainException("Margin must be lower than 100%.");
        }

        if (discountPercent > 100)
        {
            throw new DomainException("Discount cannot exceed 100%.");
        }

        Mode = mode;
        Value = Guard.NotNegative(value, nameof(Value));
        DiscountPercent = Guard.NotNegative(discountPercent, nameof(DiscountPercent));
    }

    public PricingMode Mode { get; init; }
    public decimal Value { get; init; }
    public decimal DiscountPercent { get; init; }

    public decimal PriceFor(decimal cost) => Rounding.Money(Mode switch
    {
        PricingMode.Markup => cost * (1 + Value / 100),
        PricingMode.Margin => cost / (1 - Value / 100),
        _ => Value
    });
}
