using Domain.Common;

namespace Domain.Customers;

public sealed class Customer
{
    private Customer()
    {
    }

    public Customer(string name, string taxId, string? email)
    {
        Id = Guid.CreateVersion7();
        Update(name, taxId, email);
    }

    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string TaxId { get; private set; } = string.Empty;
    public string? Email { get; private set; }

    public void Update(string name, string taxId, string? email)
    {
        Name = Guard.Required(name, nameof(Name));
        TaxId = Guard.Required(taxId, nameof(TaxId));
        Email = string.IsNullOrWhiteSpace(email) ? null : email.Trim().ToLowerInvariant();
    }
}
