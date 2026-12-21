using Api.Common;

using Application.Features.Customers.CreateCustomer;
using Application.Features.Customers.ListCustomers;

namespace Api.Endpoints;

internal static class CustomerEndpoints
{
    public static IEndpointRouteBuilder MapCustomerEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/customers").WithTags("Customers").RequireAuthorization();

        group.MapGet("/", (string? search, ListCustomersHandler handler, CancellationToken ct) => handler.Handle(search, ct));

        group.MapPost("/", async (CreateCustomerRequest request, CreateCustomerHandler handler, CancellationToken ct) =>
            {
                var customer = await handler.Handle(request, ct);
                return TypedResults.Created($"/api/customers/{customer.Id}", customer);
            })
            .WithValidation<CreateCustomerRequest>()
            .ProducesProblem(StatusCodes.Status409Conflict);

        return app;
    }
}
