namespace Domain.Common;

public static class Rounding
{
    public static decimal Money(decimal value) => Math.Round(value, 2, MidpointRounding.AwayFromZero);

    public static decimal Quantity(decimal value) => Math.Round(value, 4, MidpointRounding.AwayFromZero);
}
