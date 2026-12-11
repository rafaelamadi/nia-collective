'use client';

import React from 'react';
import { Check } from '@phosphor-icons/react';

interface ChoiceOptionProps {
    name: string;
    value: string;
    /* Pass checked and onChange to control it; leave both out to let the
       browser keep the state */
    checked?: boolean;
    onChange?: () => void;
    required?: boolean;
    /* Radio picks one; checkbox lets several be ticked. Both show a tick-box. */
    type?: 'radio' | 'checkbox';
    children: React.ReactNode;
    className?: string;
}

/**
 * A bordered option with a tick-box, for picking from a short list. The real
 * input stays in the page (visually hidden) so keyboard, screen readers and
 * native form validation all work.
 */
export function ChoiceOption({
    name,
    value,
    checked,
    onChange,
    required,
    type = 'radio',
    children,
    className = '',
}: ChoiceOptionProps) {
    return (
        <label
            className={`group flex cursor-pointer items-center gap-[var(--spacing-4)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-[var(--spacing-5)] text-base text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] has-checked:border-[var(--bg-primary)] has-checked:bg-[var(--bg-surface-hover)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--border-focus)] ${className}`}
        >
            <input
                type={type}
                name={name}
                value={value}
                checked={checked}
                onChange={onChange}
                required={required}
                className="sr-only"
            />
            <span
                aria-hidden="true"
                className="grid size-[var(--spacing-6)] shrink-0 place-items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] text-transparent group-has-checked:border-[var(--bg-primary)] group-has-checked:bg-[var(--bg-primary)] group-has-checked:text-[var(--text-inverse)]"
            >
                <Check weight="bold" className="size-[var(--spacing-4)]" />
            </span>
            {children}
        </label>
    );
}
