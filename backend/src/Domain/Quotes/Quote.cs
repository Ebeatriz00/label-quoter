using Domain.Common;

namespace Domain.Quotes;

public sealed class Quote
{
    private readonly List<QuoteLine> lines = [];
    private readonly List<QuoteVersion> versions = [];

    private Quote()
    {
    }

    public Quote(Guid customerId, DateTimeOffset now)
    {
        Id = Guid.CreateVersion7();
        CustomerId = customerId;
        Status = QuoteStatus.Draft;
        Terms = PricingTerms.Default;
        CreatedAt = now;
        UpdatedAt = now;
    }

    public Guid Id { get; private set; }
    public int Number { get; private set; }
    public Guid CustomerId { get; private set; }
    public QuoteStatus Status { get; private set; }
    public PricingTerms Terms { get; private set; } = null!;
    public DateTimeOffset CreatedAt { get; private set; }
    public DateTimeOffset UpdatedAt { get; private set; }
    public IReadOnlyList<QuoteLine> Lines => [.. lines.OrderBy(l => l.Position)];
    public IReadOnlyList<QuoteVersion> Versions => versions;

    public string Code => FormatCode(Number);

    public static string FormatCode(int number) => $"COT-{number:D5}";

    public void UpdateDraft(IEnumerable<QuoteLine> newLines, PricingTerms terms, DateTimeOffset now)
    {
        EnsureDraft();
        lines.Clear();
        foreach (var line in newLines)
        {
            line.Position = lines.Count;
            lines.Add(line);
        }

        Terms = terms;
        UpdatedAt = now;
    }

    public QuoteVersion Issue(decimal total, string snapshot, Guid issuedBy, DateTimeOffset now)
    {
        EnsureDraft();
        if (lines.Count == 0)
        {
            throw new DomainException("A quote needs at least one line to be issued.");
        }

        var version = new QuoteVersion(Id, versions.Count + 1, total, snapshot, issuedBy, now);
        versions.Add(version);
        Status = QuoteStatus.Issued;
        UpdatedAt = now;
        return version;
    }

    public void Revise(DateTimeOffset now)
    {
        if (Status != QuoteStatus.Issued)
        {
            throw new DomainException("Only issued quotes can be revised.");
        }

        Status = QuoteStatus.Draft;
        UpdatedAt = now;
    }

    private void EnsureDraft()
    {
        if (Status != QuoteStatus.Draft)
        {
            throw new DomainException("Issued quotes are immutable. Create a revision to change them.");
        }
    }
}
