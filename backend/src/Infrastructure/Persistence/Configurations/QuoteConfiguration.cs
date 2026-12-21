using Domain.Customers;
using Domain.Quotes;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Persistence.Configurations;

internal sealed class QuoteConfiguration : IEntityTypeConfiguration<Quote>
{
    public const string NumberSequence = "quote_numbers";

    public void Configure(EntityTypeBuilder<Quote> builder)
    {
        builder.ToTable("quotes");
        builder.Property(q => q.Number).HasDefaultValueSql($"nextval('{NumberSequence}')");
        builder.HasIndex(q => q.Number).IsUnique();
        builder.Ignore(q => q.Code);
        builder.Property<uint>("RowVersion").HasColumnName("xmin").IsRowVersion();
        builder.ComplexProperty(q => q.Terms);
        builder.HasOne<Customer>().WithMany().HasForeignKey(q => q.CustomerId);

        builder.OwnsMany(q => q.Lines, line =>
        {
            line.ToTable("quote_lines");
            line.WithOwner().HasForeignKey("QuoteId");
            line.HasKey(l => l.Id);
            line.Property(l => l.Id).ValueGeneratedNever();
            line.Property(l => l.Description).HasMaxLength(150);
            line.Property(l => l.ManualReason).HasMaxLength(250);
        });

        builder.HasMany(q => q.Versions).WithOne().HasForeignKey(v => v.QuoteId);
    }
}

internal sealed class QuoteVersionConfiguration : IEntityTypeConfiguration<QuoteVersion>
{
    public void Configure(EntityTypeBuilder<QuoteVersion> builder)
    {
        builder.ToTable("quote_versions");
        builder.Property(v => v.Id).ValueGeneratedNever();
        builder.HasIndex(v => new { v.QuoteId, v.Number }).IsUnique();
        builder.Property(v => v.Snapshot).HasColumnType("jsonb");
    }
}
