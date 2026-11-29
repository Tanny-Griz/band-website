import { apiDelete, apiGet, apiPost, apiPut } from './apiClient'
import type { Show } from '../types/show'

export type ShowInput = {
    showDateTime: string
}

// Loads upcoming shows, including their related tour and venue data.
export async function getShows(): Promise<Show[]> {
    return apiGet<Show[]>('/api/shows')
}

export async function createShow(show: ShowInput, tourId: number, venueId: number): Promise<Show> {
    return apiPost<Show, ShowInput>(`/api/shows?tourId=${tourId}&venueId=${venueId}`, show)
}

export async function updateShow(
    id: number,
    show: ShowInput,
    tourId: number,
    venueId: number,
): Promise<Show> {
    return apiPut<Show, ShowInput>(`/api/shows/${id}?tourId=${tourId}&venueId=${venueId}`, show)
}

export async function deleteShow(id: number): Promise<void> {
    return apiDelete(`/api/shows/${id}`)
}
