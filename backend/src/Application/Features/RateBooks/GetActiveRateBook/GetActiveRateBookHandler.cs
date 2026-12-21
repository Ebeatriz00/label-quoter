using Application.Abstractions;
using Application.Features.RateBooks;

using Domain.Users;

namespace Application.Features.RateBooks.GetActiveRateBook;

public sealed class GetActiveRateBookHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    public async Task<RateBookResponse> Handle(CancellationToken cancellationToken)
    {
        var rateBook = await db.GetActiveRateBookAsync(timeProvider.Today(), cancellationToken);
        return RateBookResponse.From(rateBook, currentUser.Role.CanSeeCosts());
    }
}
