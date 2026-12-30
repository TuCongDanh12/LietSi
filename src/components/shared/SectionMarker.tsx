import React from 'react';

interface SectionMarkerProps {
  code: string;
  title: string;
  subtitle?: string;
  accent?: 'vermilion' | 'brass';
}

export const SectionMarker: React.FC<SectionMarkerProps> = ({
  code,
  title,
  subtitle,
  accent = 'vermilion',
}) => {
  const accentColor =
    accent === 'brass' ? 'var(--accent-brass)' : 'var(--accent-vermilion)';

  return (
    <header className="pb-8 mb-10 hairline-b">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="inline-block h-3 w-[2px]"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
        <span
          className="meta-label"
          style={{ color: accentColor }}
        >
          {code}
        </span>
      </div>
      <h2 className="heading-chapter text-[var(--surface-ink)] m-0">{title}</h2>
      {subtitle && (
        <p className="prose-body mt-4 mb-0 text-[var(--surface-ink-secondary)]">
          {subtitle}
        </p>
      )}
    </header>
  );
};
