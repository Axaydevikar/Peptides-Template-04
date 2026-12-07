interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  return (
    <span className={`brand-logo-placeholder brand-logo-${variant} archivo`}>
      Your logo test
    </span>
  );
}
