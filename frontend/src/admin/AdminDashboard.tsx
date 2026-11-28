import type { Show } from '../types/show'
import type { Tour } from '../types/tour'
import type { Venue } from '../types/venue'
import { AdminQuickActions } from './AdminQuickActions'
import { AdminStatCard } from './AdminStatCard'
import { AdminUpcomingShows } from './AdminUpcomingShows'

type AdminDashboardProps = {
    tours: Tour[]
    toursLoading: boolean
    toursError: string | null
    venues: Venue[]
    venuesLoading: boolean
    venuesError: string | null
    shows: Show[]
    showsLoading: boolean
    showsError: string | null
}

export function AdminDashboard({
    tours,
    toursLoading,
    toursError,
    venues,
    venuesLoading,
    venuesError,
    shows,
    showsLoading,
    showsError,
}: AdminDashboardProps) {
    return (
        <>
            <section className="admin-stat-grid" aria-label="Content totals">
                <AdminStatCard
                    accent="teal"
                    icon="tours"
                    label="Tours"
                    value={toursLoading ? '…' : toursError ? '—' : tours.length}
                />
                <AdminStatCard
                    accent="teal"
                    icon="venue"
                    label="Venues"
                    value={venuesLoading ? '…' : venuesError ? '—' : venues.length}
                />
                <AdminStatCard
                    accent="red"
                    icon="shows"
                    label="Shows"
                    value={showsLoading ? '…' : showsError ? '—' : shows.length}
                />
            </section>

            <div className="admin-dashboard-grid">
                <AdminUpcomingShows error={showsError} loading={showsLoading} shows={shows} />
                <AdminQuickActions />
            </div>
        </>
    )
}
