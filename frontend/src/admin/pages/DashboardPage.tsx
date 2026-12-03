import { useShows } from '../../hooks/useShows'
import { useTours } from '../../hooks/useTours'
import { useVenues } from '../../hooks/useVenues'
import { useBand } from '../../hooks/useBand'
import { AdminBandProfile } from '../components/AdminBandProfile'
import { AdminQuickActions } from '../components/AdminQuickActions'
import { AdminStatCard } from '../components/AdminStatCard'
import { AdminUpcomingShows } from '../components/AdminUpcomingShows'
import type { AdminQuickAction } from '../components/AdminQuickActions'

type DashboardPageProps = {
    onQuickAction: (action: AdminQuickAction) => void
    onViewAllShows: () => void
}

export function DashboardPage({ onQuickAction, onViewAllShows }: DashboardPageProps) {
    const { tours, loading: toursLoading, error: toursError } = useTours()
    const { venues, loading: venuesLoading, error: venuesError } = useVenues()
    const { shows, loading: showsLoading, error: showsError } = useShows()
    const { band, loading: bandLoading, error: bandError, reloadBand } = useBand()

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
                <AdminUpcomingShows error={showsError} loading={showsLoading} onViewAll={onViewAllShows} shows={shows} />
                <AdminQuickActions onAction={onQuickAction} />
            </div>

            <AdminBandProfile band={band} error={bandError} loading={bandLoading} reloadBand={reloadBand} />
        </>
    )
}
