import { Button } from '../components/Button/Button'
import { AdminIcon, type AdminIconName } from '../components/icons/AdminIcon'

const quickActions: { label: string; icon: AdminIconName; variant: 'primary' | 'outline' }[] = [
    { label: 'Add Show', icon: 'add-show', variant: 'primary' },
    { label: 'Add Tour', icon: 'add-tour', variant: 'outline' },
    { label: 'Add Venue', icon: 'add-venue', variant: 'outline' },
]

export function AdminQuickActions() {
    return (
        <section className="admin-quick-actions" aria-labelledby="quick-actions-title">
            <p className="admin-kicker">Shortcuts</p>
            <h3 id="quick-actions-title">Quick Actions</h3>

            <div className="admin-quick-actions__list">
                {quickActions.map((action) => (
                    <Button
                        className="admin-quick-action"
                        disabled
                        icon={<AdminIcon name={action.icon} />}
                        key={action.label}
                        variant={action.variant}
                    >
                        {action.label}
                    </Button>
                ))}
            </div>
        </section>
    )
}
