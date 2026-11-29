import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ApiError } from '../../api/apiClient'
import { createTour, deleteTour, updateTour, type TourInput } from '../../api/tourApi'
import { Button } from '../../components/Button/Button'
import { Input } from '../../components/Input/Input'
import { useBand } from '../../hooks/useBand'
import { useShows } from '../../hooks/useShows'
import { useTours } from '../../hooks/useTours'
import type { Tour } from '../../types/tour'
import { AdminIcon } from '../components/AdminIcon'
import { AdminModal } from '../components/AdminModal'
import { AdminStatCard } from '../components/AdminStatCard'

type TourStatus = 'Upcoming' | 'Completed'

const emptyTour: TourInput = {
    tourName: '',
    startDate: '',
    endDate: '',
}

function getTourStatus(tour: Tour): TourStatus {
    return tour.endDate < new Date().toISOString().slice(0, 10) ? 'Completed' : 'Upcoming'
}

function formatTourDate(date: string) {
    return new Intl.DateTimeFormat('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(new Date(`${date}T00:00:00`))
}

type ToursPageProps = {
    openCreateRequested: boolean
    onActionHandled: () => void
}

export function ToursPage({ openCreateRequested, onActionHandled }: ToursPageProps) {
    const { tours, loading, error, reloadTours } = useTours()
    const { shows, error: showsError } = useShows()
    const { band, loading: bandLoading, error: bandError } = useBand()
    const [search, setSearch] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTour, setEditingTour] = useState<Tour | null>(null)
    const [formValues, setFormValues] = useState<TourInput>(emptyTour)
    const [isSaving, setIsSaving] = useState(false)
    const [actionError, setActionError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!openCreateRequested) {
            return
        }

        void Promise.resolve().then(() => {
            setEditingTour(null)
            setFormValues(emptyTour)
            setActionError(null)
            setIsModalOpen(true)
            onActionHandled()
        })
    }, [onActionHandled, openCreateRequested])

    const filteredTours = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase()

        if (!normalizedSearch) {
            return tours
        }

        return tours.filter((tour) => tour.tourName.toLowerCase().includes(normalizedSearch))
    }, [search, tours])

    const upcomingTours = tours.filter((tour) => getTourStatus(tour) === 'Upcoming').length
    const completedTours = tours.filter((tour) => getTourStatus(tour) === 'Completed').length

    function openCreateModal() {
        setEditingTour(null)
        setFormValues(emptyTour)
        setActionError(null)
        setIsModalOpen(true)
    }

    function openEditModal(tour: Tour) {
        setEditingTour(tour)
        setFormValues({
            tourName: tour.tourName,
            startDate: tour.startDate,
            endDate: tour.endDate,
        })
        setActionError(null)
        setIsModalOpen(true)
    }

    function closeModal() {
        if (!isSaving) {
            setIsModalOpen(false)
        }
    }

    function updateField(field: keyof TourInput, value: string) {
        setFormValues((currentValues) => ({ ...currentValues, [field]: value }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!band) {
            setActionError('No band found. Add a band before creating a tour.')
            return
        }

        setIsSaving(true)
        setActionError(null)

        try {
            if (editingTour) {
                await updateTour(editingTour.tourId, formValues, band.bandId)
                setSuccessMessage('Tour updated successfully')
            } else {
                await createTour(formValues, band.bandId)
                setSuccessMessage('Tour added successfully')
            }

            await reloadTours()
            setIsModalOpen(false)
        } catch (saveError) {
            setActionError(saveError instanceof ApiError ? 'Could not save tour.' : 'Could not connect to the server.')
        } finally {
            setIsSaving(false)
        }
    }

    async function handleDelete(tour: Tour) {
        if (!window.confirm(`Delete ${tour.tourName}?`)) {
            return
        }

        setActionError(null)

        try {
            await deleteTour(tour.tourId)
            await reloadTours()
            setSuccessMessage('Tour deleted successfully')
        } catch (deleteError) {
            setActionError(deleteError instanceof ApiError ? 'Could not delete tour.' : 'Could not connect to the server.')
        }
    }

    return (
        <>
            <section className="admin-entity-page" aria-labelledby="tours-table-title">
                <div className="admin-entity-toolbar">
                    <label className="admin-search-field">
                        <span className="sr-only">Search tours</span>
                        <Input
                            placeholder="Search tours..."
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>
                    <Button icon={<AdminIcon name="add-tour" />} onClick={openCreateModal} variant="primary">
                        Add Tour
                    </Button>
                </div>

                {bandError && <p className="admin-action-error" role="alert">Could not load the band.</p>}
                {actionError && !isModalOpen && <p className="admin-action-error" role="alert">{actionError}</p>}
                {successMessage && <p className="admin-success-message" role="status">{successMessage}</p>}

                <div className="admin-entity-table-wrap">
                    <table className="admin-entity-table admin-tours-table">
                        <caption className="sr-only" id="tours-table-title">Tours</caption>
                        <thead>
                            <tr>
                                <th scope="col">Tour Name</th>
                                <th scope="col">Start Date</th>
                                <th scope="col">End Date</th>
                                <th scope="col">Shows</th>
                                <th scope="col">Status</th>
                                <th scope="col"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && <tr><td className="admin-table-state" colSpan={6}>Loading tours…</td></tr>}
                            {!loading && error && <tr><td className="admin-table-state" colSpan={6}>Failed to load tours.</td></tr>}
                            {!loading && !error && filteredTours.length === 0 && (
                                <tr><td className="admin-table-state" colSpan={6}>{search ? 'No tours match your search.' : 'No tours yet.'}</td></tr>
                            )}
                            {!loading && !error && filteredTours.map((tour) => {
                                const status = getTourStatus(tour)
                                const showCount = showsError ? '—' : shows.filter((show) => show.tour.tourId === tour.tourId).length

                                return (
                                    <tr key={tour.tourId}>
                                        <td>{tour.tourName}</td>
                                        <td>{formatTourDate(tour.startDate)}</td>
                                        <td>{formatTourDate(tour.endDate)}</td>
                                        <td>{showCount}</td>
                                        <td><span className={`admin-tour-status admin-tour-status--${status.toLowerCase()}`}>{status}</span></td>
                                        <td className="admin-entity-actions">
                                            <Button aria-label={`Edit ${tour.tourName}`} className="admin-table-action" icon={<AdminIcon name="edit" />} onClick={() => openEditModal(tour)} variant="outline" />
                                            <Button aria-label={`Delete ${tour.tourName}`} className="admin-table-action admin-table-action--danger" icon={<AdminIcon name="delete" />} onClick={() => handleDelete(tour)} variant="outline" />
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="admin-stat-grid admin-tour-stat-grid" aria-label="Tour totals">
                <AdminStatCard label="Total Tours" value={loading ? '…' : tours.length} icon="tours" accent="teal" />
                <AdminStatCard label="Upcoming" value={loading ? '…' : upcomingTours} icon="shows" accent="red" />
                <AdminStatCard label="Completed" value={loading ? '…' : completedTours} icon="dashboard" accent="teal" />
            </section>

            {isModalOpen && (
                <AdminModal onClose={closeModal} title={editingTour ? 'Edit Tour' : 'Add Tour'}>
                    <form className="admin-entity-form" onSubmit={handleSubmit}>
                        <label>
                            Band
                            <Input
                                readOnly
                                value={bandLoading ? 'Loading band information…' : band?.bandName ?? 'No band found'}
                            />
                        </label>
                        <label>
                            Tour name *
                            <Input required value={formValues.tourName} onChange={(event) => updateField('tourName', event.target.value)} />
                        </label>
                        <div className="admin-form-row">
                            <label>
                                Start date *
                                <Input required type="date" value={formValues.startDate} onChange={(event) => updateField('startDate', event.target.value)} />
                            </label>
                            <label>
                                End date *
                                <Input required type="date" value={formValues.endDate} onChange={(event) => updateField('endDate', event.target.value)} />
                            </label>
                        </div>
                        {bandLoading && <p className="admin-form-hint">Loading band information…</p>}
                        {!bandLoading && !band && <p className="admin-form-error" role="alert">No band record found. Add the band before saving a tour.</p>}
                        {actionError && <p className="admin-form-error" role="alert">{actionError}</p>}
                        <div className="admin-modal__actions">
                            <Button disabled={isSaving} onClick={closeModal} variant="outline">Cancel</Button>
                            <Button disabled={isSaving || !band} type="submit" variant="primary">{isSaving ? 'Saving…' : editingTour ? 'Save Changes' : 'Add Tour'}</Button>
                        </div>
                    </form>
                </AdminModal>
            )}
        </>
    )
}
