import { apiDelete, apiGet, apiPost, apiPut } from './apiClient'
import type { Tour } from '../types/tour'

export type TourInput = {
    tourName: string
    startDate: string
    endDate: string
}

// Loads tours from the backend API.
export async function getTours(): Promise<Tour[]> {
    return apiGet<Tour[]>('/api/tours')
}

export async function createTour(tour: TourInput, bandId: number): Promise<Tour> {
    return apiPost<Tour, TourInput>(`/api/tours?bandId=${bandId}`, tour)
}

export async function updateTour(id: number, tour: TourInput, bandId: number): Promise<Tour> {
    return apiPut<Tour, TourInput>(`/api/tours/${id}?bandId=${bandId}`, tour)
}

export async function deleteTour(id: number): Promise<void> {
    return apiDelete(`/api/tours/${id}`)
}
