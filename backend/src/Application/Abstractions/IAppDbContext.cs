using Domain.Catalog;
using Domain.Customers;
using Domain.Pricing;
using Domain.Quotes;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Abstractions;

public interface IAppDbContext
{
    DbSet<User> Users { get; }
    DbSet<Customer> Customers { get; }
    DbSet<Material> Materials { get; }
    DbSet<RateBook> RateBooks { get; }
    DbSet<Quote> Quotes { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
