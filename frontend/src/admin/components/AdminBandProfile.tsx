import { useState, type FormEvent } from 'react'
import { ApiError } from '../../api/apiClient'
import { createBand, updateBand, type BandInput } from '../../api/bandApi'
import { Button } from '../../components/Button/Button'
import { Input, Textarea } from '../../components/Input/Input'
import type { Band } from '../../types/band'
import { AdminIcon } from './AdminIcon'
import { AdminModal } from './AdminModal'

type AdminBandProfileProps = {
    band: Band | null
    loading: boolean
    error: string | null
    reloadBand: () => Promise<void>
}

const emptyBand: BandInput = {
    bandName: '',
    genre: '',
    description: '',
}

export function AdminBandProfile({ band, loading, error, reloadBand }: AdminBandProfileProps) {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formValues, setFormValues] = useState<BandInput>(emptyBand)
    const [isSaving, setIsSaving] = useState(false)
    const [actionError, setActionError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    function openModal() {
        setFormValues(band
            ? {
                bandName: band.bandName,
                genre: band.genre ?? '',
                description: band.description ?? '',
            }
            : emptyBand)
        setActionError(null)
        setIsModalOpen(true)
    }

    function closeModal() {
        if (!isSaving) {
            setIsModalOpen(false)
        }
    }

    function updateField(field: keyof BandInput, value: string) {
        setFormValues((currentValues) => ({ ...currentValues, [field]: value }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSaving(true)
        setActionError(null)

        try {
            if (band) {
                await updateBand(band.bandId, formValues)
                setSuccessMessage('Band updated successfully')
            } else {
                await createBand(formValues)
                setSuccessMessage('Band added successfully')
            }

            await reloadBand()
            setIsModalOpen(false)
        } catch (saveError) {
            setActionError(saveError instanceof ApiError ? 'Could not save band.' : 'Could not connect to the server.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <section className="admin-band-profile" aria-labelledby="band-profile-title">
            <div className="admin-band-profile__header">
                <div>
                    <p className="admin-kicker">Profile</p>
                    <h3 id="band-profile-title">Band Profile</h3>
                </div>
                {!loading && <Button className="admin-band-profile__action" icon={<AdminIcon name="edit" />} onClick={openModal} variant="outline">{band ? 'Edit Band' : 'Add Band'}</Button>}
            </div>

            {loading && <p className="admin-band-profile__state">Loading band information…</p>}
            {!loading && error && <p className="admin-action-error" role="alert">Could not load band information.</p>}
            {!loading && !error && !band && <p className="admin-band-profile__state">No band added yet.</p>}
            {!loading && !error && band && (
                <div className="admin-band-profile__details">
                    <div>
                        <span>Name</span>
                        <strong>{band.bandName}</strong>
                    </div>
                    <div>
                        <span>Genre</span>
                        <strong>{band.genre || '—'}</strong>
                    </div>
                    <div className="admin-band-profile__description">
                        <span>Description</span>
                        <p>{band.description || '—'}</p>
                    </div>
                </div>
            )}

            {successMessage && <p className="admin-success-message" role="status">{successMessage}</p>}

            {isModalOpen && (
                <AdminModal onClose={closeModal} title={band ? 'Edit Band' : 'Add Band'}>
                    <form className="admin-entity-form" onSubmit={handleSubmit}>
                        <label>
                            Band name *
                            <Input required value={formValues.bandName} onChange={(event) => updateField('bandName', event.target.value)} />
                        </label>
                        <label>
                            Genre
                            <Input value={formValues.genre} onChange={(event) => updateField('genre', event.target.value)} />
                        </label>
                        <label>
                            Description
                            <Textarea value={formValues.description} onChange={(event) => updateField('description', event.target.value)} />
                        </label>
                        {actionError && <p className="admin-form-error" role="alert">{actionError}</p>}
                        <div className="admin-modal__actions">
                            <Button disabled={isSaving} onClick={closeModal} variant="outline">Cancel</Button>
                            <Button disabled={isSaving} type="submit" variant="primary">{isSaving ? 'Saving…' : band ? 'Save Changes' : 'Add Band'}</Button>
                        </div>
                    </form>
                </AdminModal>
            )}
        </section>
    )
}
