import { apiGet, apiPost, apiPut } from './apiClient'
import type { Band } from '../types/band'

export type BandInput = {
    bandName: string
    genre: string
    description: string
}

// Loads band data used by the public website.
export async function getBands(): Promise<Band[]> {
    return apiGet<Band[]>('/api/bands')
}

// The public site represents one band, so it uses the first record.
export async function getBand(): Promise<Band | null> {
    const bands = await getBands()
    return bands[0] ?? null
}

export async function createBand(band: BandInput): Promise<Band> {
    return apiPost<Band, BandInput>('/api/bands', band)
}

export async function updateBand(id: number, band: BandInput): Promise<Band> {
    return apiPut<Band, BandInput>(`/api/bands/${id}`, band)
}
