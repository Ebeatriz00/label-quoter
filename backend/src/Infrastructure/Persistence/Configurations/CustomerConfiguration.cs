using Domain.Customers;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Persistence.Configurations;

internal sealed class CustomerConfiguration : IEntityTypeConfiguration<Customer>
{
    public void Configure(EntityTypeBuilder<Customer> builder)
    {
        builder.ToTable("customers");
        builder.Property(c => c.Name).HasMaxLength(150);
        builder.Property(c => c.TaxId).HasMaxLength(11);
        builder.HasIndex(c => c.TaxId).IsUnique();
        builder.Property(c => c.Email).HasMaxLength(256);
    }
}
