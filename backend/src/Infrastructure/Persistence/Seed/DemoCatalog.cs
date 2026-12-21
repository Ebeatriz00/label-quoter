using Domain.Catalog;
using Domain.Customers;
using Domain.Pricing;

namespace Infrastructure.Persistence.Seed;

internal static class DemoCatalog
{
    public static RateBook CreateRateBook()
    {
        var rateBook = new RateBook("Tarifario 2026", new DateOnly(2026, 1, 1), 18, new WastePolicy(3, 2, 6, 5));

        var materials = new (string Name, string Category, decimal Cost)[]
        {
            ("Couché brillante 80 g", "Papel", 2.10m),
            ("Couché mate 80 g", "Papel", 2.25m),
            ("Térmico directo", "Papel", 1.80m),
            ("Polipropileno blanco", "Sintético", 3.90m),
            ("Polipropileno transparente", "Sintético", 4.30m),
            ("Vinil metalizado", "Sintético", 5.60m)
        };

        foreach (var (name, category, cost) in materials)
        {
            rateBook.AddMaterialRate(new MaterialRate(new Material(name, category), cost));
        }

        ChargeRate[] charges =
        [
            new("Preparación de máquina", ChargeScope.Line, ChargeMethod.Fixed, 45),
            new("Tintas", ChargeScope.Line, ChargeMethod.PerBillableSquareMeter, 0.65m, minimum: 15),
            new("Rebobinado", ChargeScope.Line, ChargeMethod.PerThousandLabels, 1.50m, minimum: 10),
            new("Mermas de proceso", ChargeScope.Line, ChargeMethod.PercentOfMaterialCost, 4),
            new("Laminado brillante", ChargeScope.Line, ChargeMethod.PerNetSquareMeter, 1.20m, minimum: 20, isOptional: true),
            new("Barniz UV sectorizado", ChargeScope.Line, ChargeMethod.PerNetSquareMeter, 0.95m, minimum: 25, isOptional: true),
            new("Hot stamping", ChargeScope.Line, ChargeMethod.PerThousandLabels, 8, minimum: 60, isOptional: true),
            new("Troquel nuevo", ChargeScope.Line, ChargeMethod.Fixed, 120, isOptional: true),
            new("Gestión de pedido", ChargeScope.Quote, ChargeMethod.Fixed, 20),
            new("Gastos administrativos", ChargeScope.Quote, ChargeMethod.PercentOfLinesCost, 5),
            new("Empaque y despacho", ChargeScope.Quote, ChargeMethod.PercentOfDirectSubtotal, 2)
        ];

        foreach (var charge in charges)
        {
            rateBook.AddChargeRate(charge);
        }

        return rateBook;
    }

    public static Customer[] CreateCustomers() =>
    [
        new("Andes Natural Foods S.A.C.", "20600000011", "compras@andesnatural.demo"),
        new("Cervecería Altiplano S.A.", "20600000029", "logistica@altiplano.demo"),
        new("Laboratorios Vida Sana S.A.C.", "20600000037", "abastecimiento@vidasana.demo"),
        new("Cosmética Pacífico E.I.R.L.", "20600000045", "ventas@cosmeticapacifico.demo"),
        new("Bodega Valle Sur S.A.C.", "20600000053", null),
        new("Distribuidora Lima Norte S.A.", "20600000061", "operaciones@limanorte.demo")
    ];
}
