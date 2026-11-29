type AdminComingSoonPageProps = {
    title: string
}

export function AdminComingSoonPage({ title }: AdminComingSoonPageProps) {
    return (
        <section className="admin-section-placeholder" aria-labelledby="admin-section-title">
            <p className="admin-kicker">Next step</p>
            <h3 id="admin-section-title">{title} management</h3>
            <p>CRUD tools for this section will be added next.</p>
        </section>
    )
}
