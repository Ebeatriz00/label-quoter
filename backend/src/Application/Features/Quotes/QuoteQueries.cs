using Application.Abstractions;
using Application.Common;

using Domain.Customers;
using Domain.Quotes;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Quotes;

internal static class QuoteQueries
{
    public static async Task<Quote> GetQuoteAsync(this IAppDbContext db, Guid id, CancellationToken cancellationToken) =>
        await db.Quotes.Include(q => q.Versions).SingleOrDefaultAsync(q => q.Id == id, cancellationToken)
        ?? throw new NotFoundException("Quote");

    public static async Task<Customer> GetCustomerAsync(this IAppDbContext db, Guid id, CancellationToken cancellationToken) =>
        await db.Customers.AsNoTracking().SingleOrDefaultAsync(c => c.Id == id, cancellationToken)
        ?? throw new NotFoundException("Customer");
}
