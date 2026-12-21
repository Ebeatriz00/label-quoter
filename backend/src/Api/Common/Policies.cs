using Domain.Users;

namespace Api.Common;

internal static class Policies
{
    public const string CanIssueQuotes = nameof(CanIssueQuotes);

    public static IServiceCollection AddPolicies(this IServiceCollection services)
    {
        services.AddAuthorizationBuilder()
            .AddPolicy(CanIssueQuotes, policy => policy.RequireRole(Enum.GetValues<Role>().Where(r => r.CanIssueQuotes()).Select(r => r.ToString())));
        return services;
    }
}
