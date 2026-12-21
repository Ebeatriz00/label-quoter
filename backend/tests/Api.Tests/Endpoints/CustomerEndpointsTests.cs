using System.Net;
using System.Net.Http.Json;

using Application.Features.Customers;
using Application.Features.Customers.CreateCustomer;

namespace Api.Tests.Endpoints;

public sealed class CustomerEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task Creates_customer_and_rejects_duplicated_tax_id()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var request = new CreateCustomerRequest("Nueva Empresa S.A.C.", "20999999991", null);

        var created = await client.PostAsJsonAsync("/api/customers", request);
        var duplicated = await client.PostAsJsonAsync("/api/customers", request);

        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, duplicated.StatusCode);
    }

    [Fact]
    public async Task Searches_by_name()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var customers = await client.GetFromJsonAsync<CustomerResponse[]>(new Uri("/api/customers?search=altiplano", UriKind.Relative));

        Assert.Single(customers!);
    }

    [Fact]
    public async Task Rejects_invalid_tax_id()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var response = await client.PostAsJsonAsync("/api/customers", new CreateCustomerRequest("X", "123", null));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }
}
