import type { Show } from '../../types/show'

type AdminUpcomingShowsProps = {
    shows: Show[]
    loading: boolean
    error: string | null
    onViewAll: () => void
}

const visibleShowCount = 5

function sortUpcomingShows(shows: Show[]) {
    return [...shows]
        .filter((show) => new Date(show.showDateTime).getTime() >= Date.now())
        .sort(
            (firstShow, secondShow) =>
                new Date(firstShow.showDateTime).getTime() - new Date(secondShow.showDateTime).getTime(),
        )
        .slice(0, visibleShowCount)
}

function formatShowMonth(showDateTime: string) {
    return new Intl.DateTimeFormat('en-US', { month: 'short' })
        .format(new Date(showDateTime))
        .toUpperCase()
}

function formatShowDay(showDateTime: string) {
    return new Intl.DateTimeFormat('en-US', { day: '2-digit' }).format(new Date(showDateTime))
}

function formatVenueLocation(show: Show) {
    return [show.venue.city, show.venue.state || show.venue.country].filter(Boolean).join(', ')
}

export function AdminUpcomingShows({ shows, loading, error, onViewAll }: AdminUpcomingShowsProps) {
    const upcomingShows = sortUpcomingShows(shows)

    return (
        <section className="admin-upcoming-shows" aria-labelledby="upcoming-shows-title">
            <div className="admin-section-header">
                <div>
                    <p className="admin-kicker">Schedule</p>
                    <h3 id="upcoming-shows-title">Upcoming Shows</h3>
                </div>
                <button className="admin-section-link" type="button" onClick={onViewAll}>
                    View All →
                </button>
            </div>

            <div className="admin-shows-table-wrap">
                <table className="admin-shows-table">
                    <thead>
                        <tr>
                            <th scope="col">Date</th>
                            <th scope="col">Show</th>
                            <th scope="col">Venue</th>
                            <th scope="col">City</th>
                            <th scope="col"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (
                            <tr>
                                <td className="admin-table-state" colSpan={5}>Loading shows…</td>
                            </tr>
                        )}

                        {!loading && error && (
                            <tr>
                                <td className="admin-table-state" colSpan={5}>Could not load shows.</td>
                            </tr>
                        )}

                        {!loading && !error && upcomingShows.length === 0 && (
                            <tr>
                                <td className="admin-table-state" colSpan={5}>No upcoming shows found.</td>
                            </tr>
                        )}

                        {!loading && !error && upcomingShows.map((show) => (
                            <tr key={show.showId}>
                                <td>
                                    <time className="admin-show-date" dateTime={show.showDateTime}>
                                        <span className="admin-show-date__month">{formatShowMonth(show.showDateTime)}</span>
                                        <strong className="admin-show-date__day">{formatShowDay(show.showDateTime)}</strong>
                                    </time>
                                </td>
                                <td className="admin-show-tour">{show.tour.tourName}</td>
                                <td>{show.venue.venueName}</td>
                                <td>{formatVenueLocation(show)}</td>
                                <td className="admin-show-actions" aria-hidden="true">•••</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
