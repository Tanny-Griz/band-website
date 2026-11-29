import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ApiError } from '../../api/apiClient'
import { createShow, deleteShow, updateShow, type ShowInput } from '../../api/showApi'
import { Button } from '../../components/Button/Button'
import { Input, Select } from '../../components/Input/Input'
import { useShows } from '../../hooks/useShows'
import { useTours } from '../../hooks/useTours'
import { useVenues } from '../../hooks/useVenues'
import type { Show } from '../../types/show'
import { AdminIcon } from '../components/AdminIcon'
import { AdminModal } from '../components/AdminModal'

type ShowFormValues = ShowInput & {
    tourId: string
    venueId: string
}

const emptyShow: ShowFormValues = {
    showDateTime: '',
    tourId: '',
    venueId: '',
}

function formatShowDate(showDateTime: string) {
    return new Intl.DateTimeFormat('en-US', {
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(new Date(showDateTime))
}

function toDateTimeInput(showDateTime: string) {
    return showDateTime.slice(0, 16)
}

type ShowsPageProps = {
    openCreateRequested: boolean
    onActionHandled: () => void
}

export function ShowsPage({ openCreateRequested, onActionHandled }: ShowsPageProps) {
    const { shows, loading, error, reloadShows } = useShows()
    const { tours, loading: toursLoading } = useTours()
    const { venues, loading: venuesLoading } = useVenues()
    const [search, setSearch] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingShow, setEditingShow] = useState<Show | null>(null)
    const [formValues, setFormValues] = useState<ShowFormValues>(emptyShow)
    const [isSaving, setIsSaving] = useState(false)
    const [actionError, setActionError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!openCreateRequested) {
            return
        }

        void Promise.resolve().then(() => {
            setEditingShow(null)
            setFormValues(emptyShow)
            setActionError(null)
            setIsModalOpen(true)
            onActionHandled()
        })
    }, [onActionHandled, openCreateRequested])

    const filteredShows = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase()

        if (!normalizedSearch) {
            return shows
        }

        return shows.filter((show) =>
            [show.tour.tourName, show.venue.venueName, show.venue.city]
                .some((value) => value.toLowerCase().includes(normalizedSearch)),
        )
    }, [search, shows])

    function openCreateModal() {
        setEditingShow(null)
        setFormValues(emptyShow)
        setActionError(null)
        setIsModalOpen(true)
    }

    function openEditModal(show: Show) {
        setEditingShow(show)
        setFormValues({
            showDateTime: toDateTimeInput(show.showDateTime),
            tourId: String(show.tour.tourId),
            venueId: String(show.venue.venueId),
        })
        setActionError(null)
        setIsModalOpen(true)
    }

    function closeModal() {
        if (!isSaving) {
            setIsModalOpen(false)
        }
    }

    function updateField(field: keyof ShowFormValues, value: string) {
        setFormValues((currentValues) => ({ ...currentValues, [field]: value }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!formValues.tourId || !formValues.venueId) {
            setActionError('Select a tour and venue before saving the show.')
            return
        }

        setIsSaving(true)
        setActionError(null)
        const tourId = Number(formValues.tourId)
        const venueId = Number(formValues.venueId)

        try {
            if (editingShow) {
                await updateShow(editingShow.showId, { showDateTime: formValues.showDateTime }, tourId, venueId)
                setSuccessMessage('Show updated successfully')
            } else {
                await createShow({ showDateTime: formValues.showDateTime }, tourId, venueId)
                setSuccessMessage('Show added successfully')
            }

            await reloadShows()
            setIsModalOpen(false)
        } catch (saveError) {
            setActionError(saveError instanceof ApiError ? 'Could not save show.' : 'Could not connect to the server.')
        } finally {
            setIsSaving(false)
        }
    }

    async function handleDelete(show: Show) {
        if (!window.confirm(`Delete the show at ${show.venue.venueName}?`)) {
            return
        }

        setActionError(null)

        try {
            await deleteShow(show.showId)
            await reloadShows()
            setSuccessMessage('Show deleted successfully')
        } catch (deleteError) {
            setActionError(deleteError instanceof ApiError ? 'Could not delete show.' : 'Could not connect to the server.')
        }
    }

    return (
        <>
            <section className="admin-entity-page" aria-labelledby="shows-table-title">
                <div className="admin-entity-toolbar">
                    <label className="admin-search-field">
                        <span className="sr-only">Search shows</span>
                        <Input
                            placeholder="Search shows..."
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>
                    <Button icon={<AdminIcon name="add-show" />} onClick={openCreateModal} variant="primary">
                        Add Show
                    </Button>
                </div>

                {actionError && !isModalOpen && <p className="admin-action-error" role="alert">{actionError}</p>}
                {successMessage && <p className="admin-success-message" role="status">{successMessage}</p>}

                <div className="admin-entity-table-wrap">
                    <table className="admin-entity-table admin-show-entity-table">
                        <caption className="sr-only" id="shows-table-title">Shows</caption>
                        <thead>
                            <tr>
                                <th scope="col">Date</th>
                                <th scope="col">Venue</th>
                                <th scope="col">City</th>
                                <th scope="col">Tour</th>
                                <th scope="col"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && <tr><td className="admin-table-state" colSpan={5}>Loading shows…</td></tr>}
                            {!loading && error && <tr><td className="admin-table-state" colSpan={5}>Failed to load shows.</td></tr>}
                            {!loading && !error && filteredShows.length === 0 && (
                                <tr><td className="admin-table-state" colSpan={5}>{search ? 'No shows match your search.' : 'No shows yet.'}</td></tr>
                            )}
                            {!loading && !error && filteredShows.map((show) => (
                                <tr key={show.showId}>
                                    <td>{formatShowDate(show.showDateTime)}</td>
                                    <td>{show.venue.venueName}</td>
                                    <td>{[show.venue.city, show.venue.state || show.venue.country].filter(Boolean).join(', ')}</td>
                                    <td>{show.tour.tourName}</td>
                                    <td className="admin-entity-actions">
                                        <Button aria-label={`Edit show at ${show.venue.venueName}`} className="admin-table-action" icon={<AdminIcon name="edit" />} onClick={() => openEditModal(show)} variant="outline" />
                                        <Button aria-label={`Delete show at ${show.venue.venueName}`} className="admin-table-action admin-table-action--danger" icon={<AdminIcon name="delete" />} onClick={() => handleDelete(show)} variant="outline" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {isModalOpen && (
                <AdminModal onClose={closeModal} title={editingShow ? 'Edit Show' : 'Add Show'}>
                    <form className="admin-entity-form" onSubmit={handleSubmit}>
                        <label>
                            Show date and time *
                            <Input required type="datetime-local" value={formValues.showDateTime} onChange={(event) => updateField('showDateTime', event.target.value)} />
                        </label>
                        <label>
                            Venue *
                            <Select required value={formValues.venueId} onChange={(event) => updateField('venueId', event.target.value)}>
                                <option value="" disabled>Select venue</option>
                                {venues.map((venue) => <option key={venue.venueId} value={venue.venueId}>{venue.venueName}</option>)}
                            </Select>
                        </label>
                        <label>
                            Tour *
                            <Select required value={formValues.tourId} onChange={(event) => updateField('tourId', event.target.value)}>
                                <option value="" disabled>Select tour</option>
                                {tours.map((tour) => <option key={tour.tourId} value={tour.tourId}>{tour.tourName}</option>)}
                            </Select>
                        </label>
                        {(toursLoading || venuesLoading) && <p className="admin-form-hint">Loading tours and venues…</p>}
                        {!toursLoading && !venuesLoading && (!tours.length || !venues.length) && (
                            <p className="admin-form-error" role="alert">Add at least one tour and one venue before saving a show.</p>
                        )}
                        {actionError && <p className="admin-form-error" role="alert">{actionError}</p>}
                        <div className="admin-modal__actions">
                            <Button disabled={isSaving} onClick={closeModal} variant="outline">Cancel</Button>
                            <Button disabled={isSaving || toursLoading || venuesLoading || !tours.length || !venues.length} type="submit" variant="primary">{isSaving ? 'Saving…' : editingShow ? 'Save Changes' : 'Add Show'}</Button>
                        </div>
                    </form>
                </AdminModal>
            )}
        </>
    )
}
