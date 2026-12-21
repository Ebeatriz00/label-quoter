using Application.Abstractions;

using Domain.Users;

using Infrastructure.Persistence.Seed;

using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence;

public sealed class DatabaseInitializer(AppDbContext db, IPasswordHasher passwordHasher, TimeProvider timeProvider)
{
    public const string DemoPassword = DemoUsers.Password;

    public async Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        await db.Database.MigrateAsync(cancellationToken);

        if (await db.Users.AnyAsync(cancellationToken))
        {
            return;
        }

        var users = DemoUsers.All.Select(u => CreateUser(u.Email, u.FullName, u.Role)).ToList();
        var rateBook = DemoCatalog.CreateRateBook();
        var customers = DemoCatalog.CreateCustomers();
        await using var transaction = await db.Database.BeginTransactionAsync(cancellationToken);

        db.Users.AddRange(users);
        db.RateBooks.Add(rateBook);
        db.Customers.AddRange(customers);
        await db.SaveChangesAsync(cancellationToken);

        var now = timeProvider.GetUtcNow();
        var quotes = DemoQuotes.CreateDrafts(rateBook, customers, now).ToList();
        db.Quotes.AddRange(quotes.Select(q => q.Quote));
        await db.SaveChangesAsync(cancellationToken);

        foreach (var (quote, customer, _) in quotes.Where(q => q.Issue))
        {
            DemoQuotes.Issue(quote, customer, rateBook, users[1], now);
        }

        await db.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);
    }

    private User CreateUser(string email, string fullName, Role role)
    {
        var user = new User(email, fullName, role);
        user.SetPasswordHash(passwordHasher.Hash(user, DemoUsers.Password));
        return user;
    }
}
