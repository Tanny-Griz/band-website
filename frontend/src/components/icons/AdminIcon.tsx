export type AdminIconName = 'dashboard' | 'tours' | 'venue' | 'shows'

type AdminIconProps = {
    name: AdminIconName
}

export function AdminIcon({ name }: AdminIconProps) {
    if (name === 'dashboard') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m3 10.5 9-7.5 9 7.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                <path d="M5.5 9.5V21h13V9.5M9.5 21v-6h5v6" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
        )
    }

    if (name === 'tours') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m12 3 8.5 5-8.5 5-8.5-5L12 3Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
                <path d="m3.5 12 8.5 5 8.5-5M3.5 16l8.5 5 8.5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
        )
    }

    if (name === 'venue') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20 10.5C20 15.7 12 21 12 21S4 15.7 4 10.5a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
                <circle cx="12" cy="10.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
        )
    }

    return (
        <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="4" y="5.5" width="16" height="15" rx="1.8" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
            <path d="M8 3.5v4M16 3.5v4M4.5 10h15" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            <path d="M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
        </svg>
    )
}
