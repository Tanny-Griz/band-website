import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import './Input.css'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...inputProps }: InputProps) {
    const inputClassName = ['ui-input', className].filter(Boolean).join(' ')

    return <input className={inputClassName} {...inputProps} />
}

type SelectProps = {
    children: ReactNode
} & SelectHTMLAttributes<HTMLSelectElement>

export function Select({ children, className = '', ...selectProps }: SelectProps) {
    const selectClassName = ['ui-input', className].filter(Boolean).join(' ')

    return <select className={selectClassName} {...selectProps}>{children}</select>
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea({ className = '', ...textareaProps }: TextareaProps) {
    const textareaClassName = ['ui-input', 'ui-textarea', className].filter(Boolean).join(' ')

    return <textarea className={textareaClassName} {...textareaProps} />
}
