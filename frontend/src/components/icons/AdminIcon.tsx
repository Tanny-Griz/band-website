export type AdminIconName = 'dashboard' | 'tours' | 'venue' | 'shows' | 'add-show' | 'add-tour' | 'add-venue' | 'edit' | 'delete'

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

    if (name === 'edit') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m4 16.5-.8 4.3 4.3-.8L19.7 7.8a2.1 2.1 0 0 0-3-3L4 16.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                <path d="m14.8 6.2 3 3" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
        )
    }

    if (name === 'delete') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M5 7h14M10 4h4l1 3H9l1-3ZM8 7l.7 13h6.6L16 7M10 10v7M14 10v7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
        )
    }

    if (name === 'tours' || name === 'add-tour') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m12 3 8.5 5-8.5 5-8.5-5L12 3Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
                <path d="m3.5 12 8.5 5 8.5-5M3.5 16l8.5 5 8.5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                {name === 'add-tour' && <path d="M18 16v5M15.5 18.5h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />}
            </svg>
        )
    }

    if (name === 'venue' || name === 'add-venue') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20 10.5C20 15.7 12 21 12 21S4 15.7 4 10.5a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
                <circle cx="12" cy="10.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                {name === 'add-venue' && <path d="M18 16v5M15.5 18.5h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />}
            </svg>
        )
    }

    if (name === 'shows' || name === 'add-show') {
        return (
            <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="4" y="5.5" width="16" height="15" rx="1.8" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
                <path d="M8 3.5v4M16 3.5v4M4.5 10h15" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
                {name === 'shows' && <path d="M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />}
                {name === 'add-show' && <path d="M18 16v5M15.5 18.5h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />}
            </svg>
        )
    }

    return null
}
