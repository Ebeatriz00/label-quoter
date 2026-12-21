using Api.Common;

using Application.Features.Quotes.CreateQuote;
using Application.Features.Quotes.DownloadQuotePdf;
using Application.Features.Quotes.GetQuote;
using Application.Features.Quotes.IssueQuote;
using Application.Features.Quotes.ListQuotes;
using Application.Features.Quotes.ReviseQuote;
using Application.Features.Quotes.SaveDraft;

using Domain.Quotes;

namespace Api.Endpoints;

internal static class QuoteEndpoints
{
    public static IEndpointRouteBuilder MapQuoteEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/quotes").WithTags("Quotes").RequireAuthorization();

        group.MapGet("/", (QuoteStatus? status, ListQuotesHandler handler, CancellationToken ct) => handler.Handle(status, ct));

        group.MapGet("/{id:guid}", (Guid id, GetQuoteHandler handler, CancellationToken ct) => handler.Handle(id, ct));

        group.MapPost("/", async (CreateQuoteRequest request, CreateQuoteHandler handler, CancellationToken ct) =>
        {
            var quote = await handler.Handle(request, ct);
            return TypedResults.Created($"/api/quotes/{quote.Id}", quote);
        });

        group.MapPut("/{id:guid}/draft", async (Guid id, SaveDraftRequest request, SaveDraftHandler handler, CancellationToken ct) =>
            {
                await handler.Handle(id, request, ct);
                return TypedResults.NoContent();
            })
            .WithValidation<SaveDraftRequest>()
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        group.MapPost("/{id:guid}/issue", (Guid id, IssueQuoteHandler handler, CancellationToken ct) => handler.Handle(id, ct))
            .RequireAuthorization(Policies.CanIssueQuotes)
            .ProducesProblem(StatusCodes.Status409Conflict)
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        group.MapPost("/{id:guid}/revise", async (Guid id, ReviseQuoteHandler handler, CancellationToken ct) =>
        {
            await handler.Handle(id, ct);
            return TypedResults.NoContent();
        });

        group.MapGet("/{id:guid}/versions/{version:int}/pdf", async (Guid id, int version, DownloadQuotePdfHandler handler, CancellationToken ct) =>
        {
            var pdf = await handler.Handle(id, version, ct);
            return TypedResults.File(pdf.Content, "application/pdf", pdf.FileName);
        });

        return app;
    }
}
