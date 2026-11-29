import { useEffect, type ReactNode } from 'react'

type AdminModalProps = {
    title: string
    children: ReactNode
    onClose: () => void
}

export function AdminModal({ title, children, onClose }: AdminModalProps) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                onClose()
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [onClose])

    return (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={onClose}>
            <div
                aria-labelledby="admin-modal-title"
                aria-modal="true"
                className="admin-modal"
                onMouseDown={(event) => event.stopPropagation()}
                role="dialog"
            >
                <div className="admin-modal__header">
                    <h3 id="admin-modal-title">{title}</h3>
                    <button className="admin-modal__close" type="button" onClick={onClose} aria-label="Close dialog">
                        ×
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}
