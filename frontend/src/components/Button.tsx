import Link from 'next/link';

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'white';
  className?: string;
};

export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const base = 'uppercase font-medium w-fit px-6 py-3';
  const primary = 'bg-primary-500 text-white hover:bg-primary-600';
  const white = 'bg-white text-primary-500 hover:bg-slate-100';
  const styles = variant === 'white' ? white : primary;

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
