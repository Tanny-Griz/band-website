import { AdminIcon, type AdminIconName } from '../components/icons/AdminIcon'

type AdminStatCardProps = {
    label: string
    value: number | string
    icon: AdminIconName
    accent: 'teal' | 'red'
}

export function AdminStatCard({ label, value, icon, accent }: AdminStatCardProps) {
    return (
        <article className={`admin-stat-card admin-stat-card--${accent}`}>
            <AdminIcon name={icon} />
            <div className="admin-stat-card__content">
                <p className="admin-stat-card__label">{label}</p>
                <strong className="admin-stat-card__value">{value}</strong>
            </div>
        </article>
    )
}
