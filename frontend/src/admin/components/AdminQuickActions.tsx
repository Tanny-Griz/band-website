import { Button } from '../../components/Button/Button'
import { AdminIcon, type AdminIconName } from './AdminIcon'

export type AdminQuickAction = 'show' | 'tour' | 'venue'

type AdminQuickActionsProps = {
    onAction: (action: AdminQuickAction) => void
}

const quickActions: { action: AdminQuickAction; label: string; icon: AdminIconName; variant: 'primary' | 'outline' }[] = [
    { action: 'show', label: 'Add Show', icon: 'add-show', variant: 'primary' },
    { action: 'tour', label: 'Add Tour', icon: 'add-tour', variant: 'outline' },
    { action: 'venue', label: 'Add Venue', icon: 'add-venue', variant: 'outline' },
]

export function AdminQuickActions({ onAction }: AdminQuickActionsProps) {
    return (
        <section className="admin-quick-actions" aria-labelledby="quick-actions-title">
            <p className="admin-kicker">Shortcuts</p>
            <h3 id="quick-actions-title">Quick Actions</h3>

            <div className="admin-quick-actions__list">
                {quickActions.map((action) => (
                    <Button
                        className="admin-quick-action"
                        icon={<AdminIcon name={action.icon} />}
                        key={action.label}
                        onClick={() => onAction(action.action)}
                        variant={action.variant}
                    >
                        {action.label}
                    </Button>
                ))}
            </div>
        </section>
    )
}
