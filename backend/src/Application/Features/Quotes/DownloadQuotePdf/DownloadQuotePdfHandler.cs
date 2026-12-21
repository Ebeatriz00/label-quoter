using Application.Abstractions;
using Application.Common;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Quotes.DownloadQuotePdf;

public sealed record QuotePdf(string FileName, byte[] Content);

public sealed class DownloadQuotePdfHandler(IAppDbContext db, IQuotePdfRenderer renderer)
{
    public async Task<QuotePdf> Handle(Guid id, int version, CancellationToken cancellationToken)
    {
        var json = await db.Quotes
            .Where(q => q.Id == id)
            .SelectMany(q => q.Versions)
            .Where(v => v.Number == version)
            .Select(v => v.Snapshot)
            .SingleOrDefaultAsync(cancellationToken)
            ?? throw new NotFoundException("Quote version");

        var snapshot = QuoteSnapshot.Deserialize(json);
        return new QuotePdf($"{snapshot.Code}-v{snapshot.Version}.pdf", renderer.Render(snapshot));
    }
}
