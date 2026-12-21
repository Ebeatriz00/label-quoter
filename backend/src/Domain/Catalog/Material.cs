using Domain.Common;

namespace Domain.Catalog;

public sealed class Material
{
    private Material()
    {
    }

    public Material(string name, string category)
    {
        Id = Guid.CreateVersion7();
        Name = Guard.Required(name, nameof(Name));
        Category = Guard.Required(category, nameof(Category));
    }

    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string Category { get; private set; } = string.Empty;
}
