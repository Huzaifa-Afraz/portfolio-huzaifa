import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'outline';

const variants: Record<Variant, string> = {
  primary:
    'bg-slate-900 text-white hover:bg-slate-800 border border-slate-900',
  secondary:
    'bg-indigo-600 text-white hover:bg-indigo-700 border border-indigo-600',
  outline:
    'bg-transparent text-slate-700 hover:bg-slate-50 border border-slate-300',
};

const base =
  'inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2';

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
