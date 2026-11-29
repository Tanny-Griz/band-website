import { Button } from '../components/Button/Button'
import { AdminIcon, type AdminIconName } from '../components/icons/AdminIcon'
import { useShows } from '../hooks/useShows'
import { useTours } from '../hooks/useTours'
import { useVenues } from '../hooks/useVenues'
import { AdminDashboard } from './AdminDashboard'
import { AdminVenuesPage } from './AdminVenuesPage'

export type AdminSection = 'dashboard' | 'tours' | 'venues' | 'shows'

type AdminLayoutProps = {
    activeSection: AdminSection
    username: string
    onLogout: () => void
    onSectionChange: (section: AdminSection) => void
}

const adminSections: { key: AdminSection; label: string; icon: AdminIconName }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'tours', label: 'Tours', icon: 'tours' },
    { key: 'venues', label: 'Venues', icon: 'venue' },
    { key: 'shows', label: 'Shows', icon: 'shows' },
]

export function AdminLayout({ activeSection, username, onLogout, onSectionChange }: AdminLayoutProps) {
    const { tours, loading: toursLoading, error: toursError } = useTours()
    const { venues, loading: venuesLoading, error: venuesError, reloadVenues } = useVenues()
    const { shows, loading: showsLoading, error: showsError } = useShows()
    const activeSectionLabel = adminSections.find((section) => section.key === activeSection)?.label ?? 'Dashboard'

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
                        {adminSections.map((section) => {
                            const isActive = activeSection === section.key

                            return (
                                <li key={section.key}>
                                    <Button
                                        className="admin-nav-item"
                                        aria-current={isActive ? 'page' : undefined}
                                        icon={<AdminIcon name={section.icon} />}
                                        onClick={() => onSectionChange(section.key)}
                                        variant={isActive ? 'primary' : 'outline'}
                                    >
                                        {section.label}
                                    </Button>
                                </li>
                            )
                        })}
                    </ul>
                </nav>

                <Button className="admin-logout" onClick={onLogout} variant="outline">
                    Log out
                </Button>
            </aside>

            <main className="admin-content">
                <div className="admin-content-header">
                    <div>
                        <p className="admin-kicker">{activeSectionLabel}</p>
                        <h2>{activeSection === 'dashboard' ? 'Welcome back' : `${activeSectionLabel} management`}</h2>
                    </div>
                    <span className="admin-user">{username}</span>
                </div>

                {activeSection === 'dashboard' ? (
                    <AdminDashboard
                        shows={shows}
                        showsError={showsError}
                        showsLoading={showsLoading}
                        tours={tours}
                        toursError={toursError}
                        toursLoading={toursLoading}
                        venues={venues}
                        venuesError={venuesError}
                        venuesLoading={venuesLoading}
                    />
                ) : activeSection === 'venues' ? (
                    <AdminVenuesPage
                        error={venuesError}
                        loading={venuesLoading}
                        reloadVenues={reloadVenues}
                        venues={venues}
                    />
                ) : (
                    <section className="admin-section-placeholder" aria-labelledby="admin-section-title">
                        <p className="admin-kicker">Next step</p>
                        <h3 id="admin-section-title">{activeSectionLabel} management</h3>
                        <p>CRUD tools for this section will be added next.</p>
                    </section>
                )}
            </main>
        </div>
    )
}
