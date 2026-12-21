using Application.Abstractions;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Customers.ListCustomers;

public sealed class ListCustomersHandler(IAppDbContext db)
{
    public async Task<IReadOnlyList<CustomerResponse>> Handle(string? search, CancellationToken cancellationToken)
    {
        var query = db.Customers.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLower();
            query = query.Where(c => c.Name.ToLower().Contains(term) || c.TaxId.Contains(term));
        }

        return await query
            .OrderBy(c => c.Name)
            .Select(c => new CustomerResponse(c.Id, c.Name, c.TaxId, c.Email))
            .ToListAsync(cancellationToken);
    }
}
