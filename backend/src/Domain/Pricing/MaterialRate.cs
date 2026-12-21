using Domain.Catalog;
using Domain.Common;

namespace Domain.Pricing;

public sealed class MaterialRate
{
    private MaterialRate()
    {
    }

    public MaterialRate(Material material, decimal costPerSquareMeter)
    {
        MaterialId = material.Id;
        Material = material;
        CostPerSquareMeter = Guard.Positive(costPerSquareMeter, nameof(CostPerSquareMeter));
    }

    public Guid MaterialId { get; private set; }
    public Material Material { get; private set; } = null!;
    public decimal CostPerSquareMeter { get; private set; }
}
