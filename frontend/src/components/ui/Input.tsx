import { forwardRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  labelRight?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, type, labelRight, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const inputId = id ?? props.name;

    return (
      <div className="flex w-full flex-col gap-[7.5px]">
        <div className="ml-[4px] flex items-center justify-between">
          <label
            htmlFor={inputId}
            className="text-[11px] leading-[16px] font-bold text-text-tertiary uppercase"
          >
            {label}
          </label>
          {labelRight && <div>{labelRight}</div>}
        </div>

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            className={cn(
              'h-12 w-full rounded-[4px] bg-primary-light px-4 py-3.5 transition-colors',
              'text-[16px] leading-[24px] font-normal text-primary-active',
              'placeholder:text-[#737685]',
              'focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
              'disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-disabled',
              error && 'border-error focus:border-error focus:ring-error/20',
              isPassword && 'pr-10',
              className,
            )}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#737685] hover:text-text-secondary"
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {hint && !error && (
          <span
            id={`${inputId}-hint`}
            className="ml-[4px] text-[11px] leading-[16px] text-[#C3C6D6]"
          >
            {hint}
          </span>
        )}

        {error && (
          <span
            id={`${inputId}-error`}
            role="alert"
            className="ml-[4px] text-[11px] leading-[16px] font-medium text-error"
          >
            {error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';