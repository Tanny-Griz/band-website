import { Button } from '../components/Button/Button'
import { AdminIcon, type AdminIconName } from '../components/icons/AdminIcon'
import { useShows } from '../hooks/useShows'
import { useTours } from '../hooks/useTours'
import { useVenues } from '../hooks/useVenues'
import { AdminStatCard } from './AdminStatCard'
import { AdminQuickActions } from './AdminQuickActions'
import { AdminUpcomingShows } from './AdminUpcomingShows'

type AdminLayoutProps = {
    username: string
    onLogout: () => void
}

const adminSections: { label: string; icon: AdminIconName }[] = [
    { label: 'Dashboard', icon: 'dashboard' },
    { label: 'Tours', icon: 'tours' },
    { label: 'Venues', icon: 'venue' },
    { label: 'Shows', icon: 'shows' },
]

export function AdminLayout({ username, onLogout }: AdminLayoutProps) {
    const { tours, loading: toursLoading, error: toursError } = useTours()
    const { venues, loading: venuesLoading, error: venuesError } = useVenues()
    const { shows, loading: showsLoading, error: showsError } = useShows()

    return (
        <div className="admin-shell">
            <aside className="admin-sidebar">
                <div>
                    <p className="admin-kicker">Band website</p>
                    <h1 className="admin-title">Admin</h1>
                </div>

                <nav aria-label="Admin sections">
                    <p className="admin-nav-label">Management</p>
                    <ul className="admin-nav-list">
                        {adminSections.map((section, index) => (
                            <li key={section.label}>
                                <Button
                                    className="admin-nav-item"
                                    disabled={index !== 0}
                                    variant={index === 0 ? 'primary' : 'outline'}
                                    aria-current={index === 0 ? 'page' : undefined}
                                    icon={<AdminIcon name={section.icon} />}
                                >
                                    {section.label}
                                </Button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Button className="admin-logout" onClick={onLogout} variant="outline">
                    Log out
                </Button>
            </aside>

            <main className="admin-content">
                <div className="admin-content-header">
                    <div>
                        <p className="admin-kicker">Dashboard</p>
                        <h2>Welcome back</h2>
                    </div>
                    <span className="admin-user">{username}</span>
                </div>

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
            </main>
        </div>
    )
}
