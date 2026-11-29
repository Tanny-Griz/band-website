import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ApiError } from '../../api/apiClient'
import { createVenue, deleteVenue, updateVenue, type VenueInput } from '../../api/venueApi'
import { Button } from '../../components/Button/Button'
import { Input } from '../../components/Input/Input'
import { useVenues } from '../../hooks/useVenues'
import type { Venue } from '../../types/venue'
import { AdminIcon } from '../components/AdminIcon'
import { AdminModal } from '../components/AdminModal'

const emptyVenue: VenueInput = {
    venueName: '',
    city: '',
    state: '',
    country: '',
}

type VenuesPageProps = {
    openCreateRequested: boolean
    onActionHandled: () => void
}

export function VenuesPage({ openCreateRequested, onActionHandled }: VenuesPageProps) {
    const { venues, loading, error, reloadVenues } = useVenues()
    const [search, setSearch] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingVenue, setEditingVenue] = useState<Venue | null>(null)
    const [formValues, setFormValues] = useState<VenueInput>(emptyVenue)
    const [isSaving, setIsSaving] = useState(false)
    const [actionError, setActionError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!openCreateRequested) {
            return
        }

        void Promise.resolve().then(() => {
            setEditingVenue(null)
            setFormValues(emptyVenue)
            setActionError(null)
            setIsModalOpen(true)
            onActionHandled()
        })
    }, [onActionHandled, openCreateRequested])

    const filteredVenues = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase()

        if (!normalizedSearch) {
            return venues
        }

        return venues.filter((venue) =>
            [venue.venueName, venue.city, venue.state, venue.country]
                .filter((value): value is string => Boolean(value))
                .some((value) => value.toLowerCase().includes(normalizedSearch)),
        )
    }, [search, venues])

    function openCreateModal() {
        setEditingVenue(null)
        setFormValues(emptyVenue)
        setActionError(null)
        setIsModalOpen(true)
    }

    function openEditModal(venue: Venue) {
        setEditingVenue(venue)
        setFormValues({
            venueName: venue.venueName,
            city: venue.city,
            state: venue.state ?? '',
            country: venue.country,
        })
        setActionError(null)
        setIsModalOpen(true)
    }

    function closeModal() {
        if (!isSaving) {
            setIsModalOpen(false)
        }
    }

    function updateField(field: keyof VenueInput, value: string) {
        setFormValues((currentValues) => ({ ...currentValues, [field]: value }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSaving(true)
        setActionError(null)

        try {
            if (editingVenue) {
                await updateVenue(editingVenue.venueId, formValues)
                setSuccessMessage('Venue updated successfully')
            } else {
                await createVenue(formValues)
                setSuccessMessage('Venue added successfully')
            }

            await reloadVenues()
            setIsModalOpen(false)
        } catch (saveError) {
            setActionError(saveError instanceof ApiError ? 'Could not save venue.' : 'Could not connect to the server.')
        } finally {
            setIsSaving(false)
        }
    }

    async function handleDelete(venue: Venue) {
        if (!window.confirm(`Delete ${venue.venueName}?`)) {
            return
        }

        setActionError(null)

        try {
            await deleteVenue(venue.venueId)
            await reloadVenues()
            setSuccessMessage('Venue deleted successfully')
        } catch (deleteError) {
            setActionError(deleteError instanceof ApiError ? 'Could not delete venue.' : 'Could not connect to the server.')
        }
    }

    return (
        <section className="admin-entity-page" aria-labelledby="venues-table-title">
            <div className="admin-entity-toolbar">
                <label className="admin-search-field">
                    <span className="sr-only">Search venues</span>
                    <Input
                        placeholder="Search venues..."
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </label>
                <Button icon={<AdminIcon name="add-venue" />} onClick={openCreateModal} variant="primary">
                    Add Venue
                </Button>
            </div>

            {actionError && !isModalOpen && <p className="admin-action-error" role="alert">{actionError}</p>}
            {successMessage && <p className="admin-success-message" role="status">{successMessage}</p>}

            <div className="admin-entity-table-wrap">
                <table className="admin-entity-table">
                    <caption className="sr-only" id="venues-table-title">Venues</caption>
                    <thead>
                        <tr>
                            <th scope="col">Name</th>
                            <th scope="col">City</th>
                            <th scope="col">State</th>
                            <th scope="col">Country</th>
                            <th scope="col"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && <tr><td className="admin-table-state" colSpan={5}>Loading venues…</td></tr>}
                        {!loading && error && <tr><td className="admin-table-state" colSpan={5}>Failed to load venues.</td></tr>}
                        {!loading && !error && filteredVenues.length === 0 && (
                            <tr><td className="admin-table-state" colSpan={5}>{search ? 'No venues match your search.' : 'No venues yet.'}</td></tr>
                        )}
                        {!loading && !error && filteredVenues.map((venue) => (
                            <tr key={venue.venueId}>
                                <td>{venue.venueName}</td>
                                <td>{venue.city}</td>
                                <td>{venue.state || '—'}</td>
                                <td>{venue.country}</td>
                                <td className="admin-entity-actions">
                                    <Button aria-label={`Edit ${venue.venueName}`} className="admin-table-action" icon={<AdminIcon name="edit" />} onClick={() => openEditModal(venue)} variant="outline" />
                                    <Button aria-label={`Delete ${venue.venueName}`} className="admin-table-action admin-table-action--danger" icon={<AdminIcon name="delete" />} onClick={() => handleDelete(venue)} variant="outline" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <AdminModal onClose={closeModal} title={editingVenue ? 'Edit Venue' : 'Add Venue'}>
                    <form className="admin-entity-form" onSubmit={handleSubmit}>
                        <label>
                            Venue name *
                            <Input required value={formValues.venueName} onChange={(event) => updateField('venueName', event.target.value)} />
                        </label>
                        <label>
                            City *
                            <Input required value={formValues.city} onChange={(event) => updateField('city', event.target.value)} />
                        </label>
                        <div className="admin-form-row">
                            <label>
                                State
                                <Input value={formValues.state} onChange={(event) => updateField('state', event.target.value)} />
                            </label>
                            <label>
                                Country *
                                <Input required value={formValues.country} onChange={(event) => updateField('country', event.target.value)} />
                            </label>
                        </div>
                        {actionError && <p className="admin-form-error" role="alert">{actionError}</p>}
                        <div className="admin-modal__actions">
                            <Button disabled={isSaving} onClick={closeModal} variant="outline">Cancel</Button>
                            <Button disabled={isSaving} type="submit" variant="primary">{isSaving ? 'Saving…' : editingVenue ? 'Save Changes' : 'Add Venue'}</Button>
                        </div>
                    </form>
                </AdminModal>
            )}
        </section>
    )
}
