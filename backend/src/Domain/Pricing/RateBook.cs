using Domain.Common;

namespace Domain.Pricing;

public sealed class RateBook
{
    private readonly List<MaterialRate> materialRates = [];
    private readonly List<ChargeRate> chargeRates = [];

    private RateBook()
    {
    }

    public RateBook(string name, DateOnly validFrom, decimal taxPercent, WastePolicy waste)
    {
        Id = Guid.CreateVersion7();
        Name = Guard.Required(name, nameof(Name));
        ValidFrom = validFrom;
        TaxPercent = Guard.NotNegative(taxPercent, nameof(TaxPercent));
        Waste = waste;
    }

    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public DateOnly ValidFrom { get; private set; }
    public decimal TaxPercent { get; private set; }
    public WastePolicy Waste { get; private set; } = null!;
    public IReadOnlyList<MaterialRate> MaterialRates => materialRates;
    public IReadOnlyList<ChargeRate> ChargeRates => chargeRates;

    public void AddMaterialRate(MaterialRate rate) => materialRates.Add(rate);

    public void AddChargeRate(ChargeRate rate) => chargeRates.Add(rate);

    public MaterialRate RateFor(Guid materialId) =>
        materialRates.SingleOrDefault(r => r.MaterialId == materialId)
        ?? throw new DomainException("The material has no rate in the active rate book.");

    public IEnumerable<ChargeRate> ChargesFor(ChargeScope scope, IReadOnlyCollection<Guid> selectedOptional) =>
        chargeRates.Where(c => c.Scope == scope && (!c.IsOptional || selectedOptional.Contains(c.Id)));
}
