namespace Domain.Quotes;

public sealed class QuoteVersion
{
    private QuoteVersion()
    {
    }

    internal QuoteVersion(Guid quoteId, int number, decimal total, string snapshot, Guid issuedBy, DateTimeOffset issuedAt)
    {
        Id = Guid.CreateVersion7();
        QuoteId = quoteId;
        Number = number;
        Total = total;
        Snapshot = snapshot;
        IssuedBy = issuedBy;
        IssuedAt = issuedAt;
    }

    public Guid Id { get; private set; }
    public Guid QuoteId { get; private set; }
    public int Number { get; private set; }
    public decimal Total { get; private set; }
    public string Snapshot { get; private set; } = string.Empty;
    public Guid IssuedBy { get; private set; }
    public DateTimeOffset IssuedAt { get; private set; }
}
