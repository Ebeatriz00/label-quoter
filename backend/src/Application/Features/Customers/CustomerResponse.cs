using Domain.Customers;

namespace Application.Features.Customers;

public sealed record CustomerResponse(Guid Id, string Name, string TaxId, string? Email)
{
    public static CustomerResponse From(Customer customer) => new(customer.Id, customer.Name, customer.TaxId, customer.Email);
}
