namespace Domain.Users;

public static class RolePermissions
{
    public static bool CanSeeCosts(this Role role) => role is Role.Admin or Role.Approver;

    public static bool CanIssueQuotes(this Role role) => role is Role.Admin or Role.Approver;
}
