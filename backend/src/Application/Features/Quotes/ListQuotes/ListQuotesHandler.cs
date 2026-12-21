using Application.Abstractions;

using Domain.Quotes;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Quotes.ListQuotes;

public sealed class ListQuotesHandler(IAppDbContext db)
{
    public async Task<IReadOnlyList<QuoteSummary>> Handle(QuoteStatus? status, CancellationToken cancellationToken)
    {
        var rows = await db.Quotes
            .AsNoTracking()
            .Where(q => status == null || q.Status == status)
            .Join(db.Customers, q => q.CustomerId, c => c.Id, (q, c) => new
            {
                q.Id,
                q.Number,
                CustomerName = c.Name,
                q.Status,
                Versions = q.Versions.Count,
                LastIssuedTotal = q.Versions.OrderByDescending(v => v.Number).Select(v => (decimal?)v.Total).FirstOrDefault(),
                q.UpdatedAt
            })
            .OrderByDescending(q => q.UpdatedAt)
            .ToListAsync(cancellationToken);

        return [.. rows.Select(r => new QuoteSummary(
            r.Id,
            Quote.FormatCode(r.Number),
            r.CustomerName,
            r.Status.ToString(),
            r.Versions,
            r.LastIssuedTotal,
            r.UpdatedAt))];
    }
}
