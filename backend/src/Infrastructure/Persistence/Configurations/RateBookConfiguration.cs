using Domain.Pricing;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Persistence.Configurations;

internal sealed class RateBookConfiguration : IEntityTypeConfiguration<RateBook>
{
    private const string RateBookId = "RateBookId";

    public void Configure(EntityTypeBuilder<RateBook> builder)
    {
        builder.ToTable("rate_books");
        builder.Property(r => r.Name).HasMaxLength(120);
        builder.HasIndex(r => r.ValidFrom).IsUnique();
        builder.ComplexProperty(r => r.Waste);

        builder.HasMany(r => r.MaterialRates).WithOne().HasForeignKey(RateBookId);
        builder.HasMany(r => r.ChargeRates).WithOne().HasForeignKey(RateBookId);
    }
}

internal sealed class MaterialRateConfiguration : IEntityTypeConfiguration<MaterialRate>
{
    public void Configure(EntityTypeBuilder<MaterialRate> builder)
    {
        builder.ToTable("material_rates");
        builder.HasKey("RateBookId", nameof(MaterialRate.MaterialId));
        builder.HasOne(m => m.Material).WithMany().HasForeignKey(m => m.MaterialId);
    }
}

internal sealed class ChargeRateConfiguration : IEntityTypeConfiguration<ChargeRate>
{
    public void Configure(EntityTypeBuilder<ChargeRate> builder)
    {
        builder.ToTable("charge_rates");
        builder.Property(c => c.Name).HasMaxLength(120);
        builder.Ignore(c => c.IsPercentage);
    }
}
