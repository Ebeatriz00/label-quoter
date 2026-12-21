using Application.Abstractions;

using Domain.Catalog;
using Domain.Customers;
using Domain.Pricing;
using Domain.Quotes;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IAppDbContext
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Material> Materials => Set<Material>();
    public DbSet<RateBook> RateBooks => Set<RateBook>();
    public DbSet<Quote> Quotes => Set<Quote>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasSequence<int>(Configurations.QuoteConfiguration.NumberSequence);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }

    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        configurationBuilder.Properties<decimal>().HavePrecision(18, 4);
        configurationBuilder.Properties<Role>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<ChargeScope>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<ChargeMethod>().HaveConversion<string>().HaveMaxLength(40);
        configurationBuilder.Properties<QuoteStatus>().HaveConversion<string>().HaveMaxLength(20);
        configurationBuilder.Properties<PricingMode>().HaveConversion<string>().HaveMaxLength(20);
    }
}
