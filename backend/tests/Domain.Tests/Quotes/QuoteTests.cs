using Domain.Common;
using Domain.Quotes;

namespace Domain.Tests.Quotes;

public sealed class QuoteTests
{
    private static readonly DateTimeOffset Now = new(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);

    private static Quote DraftWithLine()
    {
        var quote = new Quote(Guid.NewGuid(), Now);
        quote.UpdateDraft([new QuoteLine("Etiqueta", Guid.NewGuid(), 1000, 50, 30, [])], PricingTerms.Default, Now);
        return quote;
    }

    [Fact]
    public void Cannot_issue_without_lines() =>
        Assert.Throws<DomainException>(() => new Quote(Guid.NewGuid(), Now).Issue(0, "{}", Guid.NewGuid(), Now));

    [Fact]
    public void Issued_quote_is_immutable()
    {
        var quote = DraftWithLine();
        quote.Issue(100, "{}", Guid.NewGuid(), Now);

        Assert.Throws<DomainException>(() => quote.UpdateDraft([], PricingTerms.Default, Now));
        Assert.Throws<DomainException>(() => quote.Issue(100, "{}", Guid.NewGuid(), Now));
    }

    [Fact]
    public void Revision_creates_the_next_version()
    {
        var quote = DraftWithLine();
        quote.Issue(100, "{}", Guid.NewGuid(), Now);

        quote.Revise(Now);
        var second = quote.Issue(120, "{}", Guid.NewGuid(), Now);

        Assert.Equal(2, second.Number);
        Assert.Equal(QuoteStatus.Issued, quote.Status);
    }

    [Fact]
    public void Manual_consumption_requires_reason() =>
        Assert.Throws<DomainException>(() => new QuoteLine("Etiqueta", Guid.NewGuid(), 10, 10, 10, [], manualSquareMeters: 5));

    [Fact]
    public void Margin_must_be_lower_than_one_hundred_percent() =>
        Assert.Throws<DomainException>(() => new PricingTerms(PricingMode.Margin, 100, 0));
}
