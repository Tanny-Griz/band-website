import { Button } from '../components/Button/Button'
import { AdminIcon } from './components/AdminIcon'
import type { AdminQuickAction } from './components/AdminQuickActions'
import { adminSections, type AdminSection } from './config/adminSections'
import { DashboardPage } from './pages/DashboardPage'
import { ShowsPage } from './pages/ShowsPage'
import { ToursPage } from './pages/ToursPage'
import { VenuesPage } from './pages/VenuesPage'

type AdminLayoutProps = {
    activeSection: AdminSection
    username: string
    onLogout: () => void
    onActionHandled: () => void
    onQuickAction: (action: AdminQuickAction) => void
    onSectionChange: (section: AdminSection) => void
    requestedAction: AdminQuickAction | null
}

export function AdminLayout({
    activeSection,
    username,
    onLogout,
    onActionHandled,
    onQuickAction,
    onSectionChange,
    requestedAction,
}: AdminLayoutProps) {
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
                    <DashboardPage onQuickAction={onQuickAction} onViewAllShows={() => onSectionChange('shows')} />
                ) : activeSection === 'venues' ? (
                    <VenuesPage onActionHandled={onActionHandled} openCreateRequested={requestedAction === 'venue'} />
                ) : activeSection === 'tours' ? (
                    <ToursPage onActionHandled={onActionHandled} openCreateRequested={requestedAction === 'tour'} />
                ) : (
                    <ShowsPage onActionHandled={onActionHandled} openCreateRequested={requestedAction === 'show'} />
                )}
            </main>
        </div>
    )
}
