import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError } from '../api/apiClient'
import { Button } from '../components/Button/Button'
import { Input } from '../components/Input/Input'

type AdminLoginPageProps = {
    onLogin: (username: string, password: string) => Promise<void>
}

export function AdminLoginPage({ onLogin }: AdminLoginPageProps) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)
        setIsSubmitting(true)

        try {
            await onLogin(username, password)
        } catch (loginError) {
            setError(loginError instanceof ApiError && loginError.status === 401
                ? 'Incorrect username or password.'
                : 'Could not connect to the server.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="admin-login-page">
            <section className="admin-login-card" aria-labelledby="admin-login-title">
                <p className="admin-kicker">Band website / private area</p>
                <h1 id="admin-login-title">Admin sign in</h1>
                <p className="admin-login-description">
                    Manage your website content from one place.
                </p>

                <form className="admin-login-form" onSubmit={handleSubmit}>
                    <label>
                        Username
                        <Input
                            autoComplete="username"
                            required
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                        />
                    </label>

                    <label>
                        Password
                        <Input
                            autoComplete="current-password"
                            required
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </label>

                    {error && <p className="admin-form-error" role="alert">{error}</p>}

                    <Button className="admin-submit" type="submit" variant="primary" disabled={isSubmitting}>
                        {isSubmitting ? 'Checking…' : 'Sign in'}
                    </Button>
                </form>
            </section>
        </main>
    )
}
