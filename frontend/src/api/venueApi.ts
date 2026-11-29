import { apiDelete, apiGet, apiPost, apiPut } from './apiClient'
import type { Venue } from '../types/venue'

export type VenueInput = {
    venueName: string
    city: string
    state: string
    country: string
}

// Loads venue records used by shows and the future admin panel.
export async function getVenues(): Promise<Venue[]> {
    return apiGet<Venue[]>('/api/venues')
}

export async function createVenue(venue: VenueInput): Promise<Venue> {
    return apiPost<Venue, VenueInput>('/api/venues', venue)
}

export async function updateVenue(id: number, venue: VenueInput): Promise<Venue> {
    return apiPut<Venue, VenueInput>(`/api/venues/${id}`, venue)
}

export async function deleteVenue(id: number): Promise<void> {
    return apiDelete(`/api/venues/${id}`)
}
