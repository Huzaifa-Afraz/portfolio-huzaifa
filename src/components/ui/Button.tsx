import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'outline';

const variants: Record<Variant, string> = {
  primary:
    'bg-sky-600 text-white hover:bg-sky-700 border border-sky-600',
  secondary:
    'bg-white text-sky-700 hover:bg-sky-50 border border-sky-200',
  outline:
    'bg-white text-slate-700 hover:border-sky-400 hover:text-sky-600 border border-slate-200',
};

const base =
  'inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export function LinkButton({ variant = 'primary', className = '', ...props }: LinkButtonProps) {
  return (
    <a
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
