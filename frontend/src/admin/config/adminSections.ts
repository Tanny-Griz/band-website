import type { AdminIconName } from '../components/AdminIcon'

export type AdminSection = 'dashboard' | 'tours' | 'venues' | 'shows'

export const adminSections: { key: AdminSection; label: string; icon: AdminIconName }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'tours', label: 'Tours', icon: 'tours' },
    { key: 'venues', label: 'Venues', icon: 'venue' },
    { key: 'shows', label: 'Shows', icon: 'shows' },
]
