import { useEffect, useState } from 'react'
import {
    apiGet,
    clearAdminSession,
    getAdminSession,
    type AdminSession,
    verifyAdminCredentials,
} from '../api/apiClient'
import { AdminLayout } from './AdminLayout'
import type { AdminQuickAction } from './components/AdminQuickActions'
import type { AdminSection } from './config/adminSections'
import { AdminLoginPage } from './AdminLoginPage'
import './admin.css'

export function AdminApp() {
    const [session, setSession] = useState<AdminSession | null>(getAdminSession)
    const [isRestoring, setIsRestoring] = useState(Boolean(session))
    const [activeSection, setActiveSection] = useState<AdminSection>('dashboard')
    const [requestedAction, setRequestedAction] = useState<AdminQuickAction | null>(null)

    useEffect(() => {
        if (!session) {
            return
        }

        apiGet('/api/auth/me')
            .catch(() => {
                clearAdminSession()
                setSession(null)
            })
            .finally(() => setIsRestoring(false))
    }, [session])

    async function handleLogin(username: string, password: string) {
        const nextSession = await verifyAdminCredentials(username, password)
        setSession(nextSession)
    }

    function handleLogout() {
        clearAdminSession()
        setSession(null)
    }

    function handleQuickAction(action: AdminQuickAction) {
        const targetSection: Record<AdminQuickAction, AdminSection> = {
            show: 'shows',
            tour: 'tours',
            venue: 'venues',
        }

        setRequestedAction(action)
        setActiveSection(targetSection[action])
    }

    if (isRestoring) {
        return <div className="admin-loading">Checking session…</div>
    }

    if (!session) {
        return <AdminLoginPage onLogin={handleLogin} />
    }

    return (
        <AdminLayout
            activeSection={activeSection}
            onLogout={handleLogout}
            onActionHandled={() => setRequestedAction(null)}
            onQuickAction={handleQuickAction}
            onSectionChange={setActiveSection}
            requestedAction={requestedAction}
            username={session.username}
        />
    )
}
