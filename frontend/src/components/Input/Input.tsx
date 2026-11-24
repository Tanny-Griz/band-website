import type { InputHTMLAttributes } from 'react'
import './Input.css'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...inputProps }: InputProps) {
    const inputClassName = ['ui-input', className].filter(Boolean).join(' ')

    return <input className={inputClassName} {...inputProps} />
}
