using Application.Abstractions;
using Application.Common;

using Domain.Customers;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Customers.CreateCustomer;

public sealed class CreateCustomerHandler(IAppDbContext db)
{
    public async Task<CustomerResponse> Handle(CreateCustomerRequest request, CancellationToken cancellationToken)
    {
        if (await db.Customers.AnyAsync(c => c.TaxId == request.TaxId, cancellationToken))
        {
            throw new ConflictException("A customer with this tax id already exists.");
        }

        var customer = new Customer(request.Name, request.TaxId, request.Email);
        db.Customers.Add(customer);
        await db.SaveChangesAsync(cancellationToken);

        return CustomerResponse.From(customer);
    }
}
