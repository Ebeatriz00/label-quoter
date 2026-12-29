using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;

using Application.Features.Customers;
using Application.Features.Quotes;
using Application.Features.Quotes.CreateQuote;
using Application.Features.Quotes.GetQuote;
using Application.Features.Quotes.ListQuotes;
using Application.Features.Quotes.SaveDraft;
using Application.Features.RateBooks.GetActiveRateBook;

using Domain.Quotes;

namespace Api.Tests.Endpoints;

public sealed class QuoteEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { Converters = { new JsonStringEnumConverter() } };

    [Fact]
    public async Task Lists_seeded_quotes()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        var quotes = await client.GetFromJsonAsync<QuoteSummary[]>(new Uri("/api/quotes", UriKind.Relative), Json);

        Assert.True(quotes!.Length >= 5);
        Assert.Contains(quotes, q => q.Status == "Issued" && q.LastIssuedTotal > 0);
    }

    [Fact]
    public async Task Hides_costs_from_sales_users()
    {
        var user = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var approver = await factory.CreateAuthenticatedClientAsync("approver@demo.com");
        var id = await CreateDraftAsync(approver);

        var forUser = await GetQuoteAsync(user, id);
        var forApprover = await GetQuoteAsync(approver, id);

        Assert.Null(forUser.Calculation.Cost);
        Assert.Null(forUser.Calculation.Lines[0].Charges);
        Assert.False(forUser.CanIssue);
        Assert.NotNull(forApprover.Calculation.Cost);
        Assert.Equal(forApprover.Calculation.Total, forUser.Calculation.Total);
    }

    [Fact]
    public async Task Issues_an_immutable_version_with_pdf()
    {
        var client = await factory.CreateAuthenticatedClientAsync("approver@demo.com");
        var id = await CreateDraftAsync(client);

        var issue = await client.PostAsync(new Uri($"/api/quotes/{id}/issue", UriKind.Relative), null);
        var editAfterIssue = await client.PutAsJsonAsync($"/api/quotes/{id}/draft", await DraftRequestAsync(client), Json);
        var pdf = await client.GetAsync(new Uri($"/api/quotes/{id}/versions/1/pdf", UriKind.Relative));

        Assert.Equal(HttpStatusCode.OK, issue.StatusCode);
        Assert.Equal(HttpStatusCode.UnprocessableEntity, editAfterIssue.StatusCode);
        Assert.Equal("application/pdf", pdf.Content.Headers.ContentType!.MediaType);
        Assert.StartsWith("%PDF", System.Text.Encoding.ASCII.GetString(await pdf.Content.ReadAsByteArrayAsync())[..4]);
    }

    [Fact]
    public async Task Revision_creates_a_second_version()
    {
        var client = await factory.CreateAuthenticatedClientAsync("admin@demo.com");
        var id = await CreateDraftAsync(client);
        await client.PostAsync(new Uri($"/api/quotes/{id}/issue", UriKind.Relative), null);

        await client.PostAsync(new Uri($"/api/quotes/{id}/revise", UriKind.Relative), null);
        await client.PostAsync(new Uri($"/api/quotes/{id}/issue", UriKind.Relative), null);

        Assert.Equal([2, 1], (await GetQuoteAsync(client, id)).Versions.Select(v => v.Number));
    }

    [Fact]
    public async Task Sales_users_cannot_issue()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var id = await CreateDraftAsync(client);

        var response = await client.PostAsync(new Uri($"/api/quotes/{id}/issue", UriKind.Relative), null);

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    [Fact]
    public async Task Keeps_lines_in_the_order_they_were_saved()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var id = await CreateDraftAsync(client);
        var draft = await DraftRequestAsync(client);
        string[] names = [.. Enumerable.Range(1, 12).Select(i => $"Etiqueta {i}")];

        var saved = await client.PutAsJsonAsync($"/api/quotes/{id}/draft", draft with { Lines = [.. names.Select(n => draft.Lines[0] with { Description = n })] }, Json);
        saved.EnsureSuccessStatusCode();
        var quote = await GetQuoteAsync(client, id);

        Assert.Equal(names, quote.Lines.Select(l => l.Description));
        Assert.Equal(names, quote.Calculation.Lines.Select(l => l.Description));
    }

    [Fact]
    public async Task Rejects_invalid_draft()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var id = await CreateDraftAsync(client);

        var response = await client.PutAsJsonAsync($"/api/quotes/{id}/draft", new SaveDraftRequest([], PricingMode.Margin, 120, 0), Json);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    private static async Task<Guid> CreateDraftAsync(HttpClient client)
    {
        var customers = await client.GetFromJsonAsync<CustomerResponse[]>(new Uri("/api/customers", UriKind.Relative));
        var created = await client.PostAsJsonAsync("/api/quotes", new CreateQuoteRequest(customers![0].Id));
        var quote = await created.Content.ReadFromJsonAsync<CreateQuoteResponse>();

        var saved = await client.PutAsJsonAsync($"/api/quotes/{quote!.Id}/draft", await DraftRequestAsync(client), Json);
        saved.EnsureSuccessStatusCode();
        return quote.Id;
    }

    private static async Task<SaveDraftRequest> DraftRequestAsync(HttpClient client)
    {
        var rateBook = await client.GetFromJsonAsync<RateBookResponse>(new Uri("/api/rate-books/active", UriKind.Relative));
        var finish = rateBook!.Charges.First(c => c.IsOptional).Id;
        var line = new DraftLine("Etiqueta de prueba", rateBook.Materials[0].Id, 5000, 80, 50, [finish], null, null);
        return new SaveDraftRequest([line], PricingMode.Markup, 30, 5);
    }

    private static async Task<QuoteDetailResponse> GetQuoteAsync(HttpClient client, Guid id) =>
        (await client.GetFromJsonAsync<QuoteDetailResponse>(new Uri($"/api/quotes/{id}", UriKind.Relative), Json))!;
}
