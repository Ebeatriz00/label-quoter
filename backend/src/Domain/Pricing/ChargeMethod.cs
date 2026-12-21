namespace Domain.Pricing;

public enum ChargeMethod
{
    Fixed,
    PerThousandLabels,
    PerNetSquareMeter,
    PerBillableSquareMeter,
    PercentOfMaterialCost,
    PercentOfLinesCost,
    PercentOfDirectSubtotal
}
