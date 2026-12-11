import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    hasError?: boolean;
}

/**
 * Multi-line text field. Shares the single-line Input's styles
 * (shared/styles/input.css); resizes vertically only.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ hasError, className = '', ...props }, ref) => {
        const classes = [
            'input',
            'min-h-[var(--spacing-32)] resize-y',
            hasError ? 'input-error' : '',
            className
        ].filter(Boolean).join(' ');

        return <textarea ref={ref} className={classes} {...props} />;
    }
);

Textarea.displayName = 'Textarea';
