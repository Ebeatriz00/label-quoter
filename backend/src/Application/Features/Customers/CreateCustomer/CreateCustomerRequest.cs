namespace Application.Features.Customers.CreateCustomer;

public sealed record CreateCustomerRequest(string Name, string TaxId, string? Email);
