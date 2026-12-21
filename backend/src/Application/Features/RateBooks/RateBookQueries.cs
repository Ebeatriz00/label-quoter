using Application.Abstractions;
using Application.Common;

using Domain.Pricing;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.RateBooks;

internal static class RateBookQueries
{
    public static async Task<RateBook> GetActiveRateBookAsync(this IAppDbContext db, DateOnly today, CancellationToken cancellationToken) =>
        await db.RateBooks
            .AsNoTracking()
            .Include(r => r.MaterialRates).ThenInclude(m => m.Material)
            .Include(r => r.ChargeRates)
            .Where(r => r.ValidFrom <= today)
            .OrderByDescending(r => r.ValidFrom)
            .FirstOrDefaultAsync(cancellationToken)
        ?? throw new NotFoundException("Active rate book");

    public static DateOnly Today(this TimeProvider timeProvider) => DateOnly.FromDateTime(timeProvider.GetUtcNow().UtcDateTime);
}
