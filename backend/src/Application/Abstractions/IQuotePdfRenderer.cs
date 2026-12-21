using Application.Features.Quotes;

namespace Application.Abstractions;

public interface IQuotePdfRenderer
{
    byte[] Render(QuoteSnapshot snapshot);
}
