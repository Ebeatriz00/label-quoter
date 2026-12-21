using Application.Features.RateBooks.GetActiveRateBook;

namespace Api.Endpoints;

internal static class RateBookEndpoints
{
    public static IEndpointRouteBuilder MapRateBookEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/rate-books/active", (GetActiveRateBookHandler handler, CancellationToken ct) => handler.Handle(ct))
            .WithTags("Rate books")
            .RequireAuthorization();

        return app;
    }
}
