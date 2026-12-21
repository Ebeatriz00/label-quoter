using Domain.Common;

namespace Domain.Pricing;

public sealed class ChargeRate
{
    private static readonly ChargeMethod[] LineOnly =
    [
        ChargeMethod.PerThousandLabels,
        ChargeMethod.PerNetSquareMeter,
        ChargeMethod.PerBillableSquareMeter,
        ChargeMethod.PercentOfMaterialCost
    ];

    private ChargeRate()
    {
    }

    public ChargeRate(string name, ChargeScope scope, ChargeMethod method, decimal amount, decimal minimum = 0, bool isOptional = false)
    {
        if (scope == ChargeScope.Quote && LineOnly.Contains(method))
        {
            throw new DomainException($"{method} can only be used on line charges.");
        }

        if (scope == ChargeScope.Line && method == ChargeMethod.PercentOfLinesCost)
        {
            throw new DomainException($"{method} can only be used on quote charges.");
        }

        if (scope == ChargeScope.Quote && isOptional)
        {
            throw new DomainException("Quote charges cannot be optional.");
        }

        Id = Guid.CreateVersion7();
        Name = Guard.Required(name, nameof(Name));
        Scope = scope;
        Method = method;
        Amount = Guard.NotNegative(amount, nameof(Amount));
        Minimum = Guard.NotNegative(minimum, nameof(Minimum));
        IsOptional = isOptional;
    }

    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public ChargeScope Scope { get; private set; }
    public ChargeMethod Method { get; private set; }
    public decimal Amount { get; private set; }
    public decimal Minimum { get; private set; }
    public bool IsOptional { get; private set; }

    public bool IsPercentage => Method is ChargeMethod.PercentOfMaterialCost or ChargeMethod.PercentOfLinesCost or ChargeMethod.PercentOfDirectSubtotal;
}
