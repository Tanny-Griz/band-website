const adminSessionStorageKey = 'band-admin-session'

export type AdminSession = {
    username: string
    authorization: string
}

export class ApiError extends Error {
    readonly status: number

    constructor(status: number) {
        super(`Request failed: ${status}`)
        this.status = status
    }
}

function getApiBaseUrl() {
    return (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
}

export function getAdminSession(): AdminSession | null {
    const storedSession = sessionStorage.getItem(adminSessionStorageKey)

    if (!storedSession) {
        return null
    }

    try {
        return JSON.parse(storedSession) as AdminSession
    } catch {
        sessionStorage.removeItem(adminSessionStorageKey)
        return null
    }
}

export function saveAdminSession(session: AdminSession) {
    sessionStorage.setItem(adminSessionStorageKey, JSON.stringify(session))
}

export function clearAdminSession() {
    sessionStorage.removeItem(adminSessionStorageKey)
}

export async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers)
    const storedSession = getAdminSession()

    if (storedSession && !headers.has('Authorization')) {
        headers.set('Authorization', storedSession.authorization)
    }

    const response = await fetch(`${getApiBaseUrl()}${url}`, {
        ...options,
        headers,
    })

    if (!response.ok) {
        throw new ApiError(response.status)
    }

    if (response.status === 204) {
        return undefined as T
    }

    return response.json()
}

export async function apiGet<T>(url: string): Promise<T> {
    return apiRequest<T>(url)
}

export async function verifyAdminCredentials(username: string, password: string) {
    const authorization = `Basic ${window.btoa(`${username}:${password}`)}`
    const admin = await apiRequest<{ username: string }>('/api/auth/me', {
        headers: { Authorization: authorization },
    })
    const session = { username: admin.username, authorization }

    saveAdminSession(session)
    return session
}
