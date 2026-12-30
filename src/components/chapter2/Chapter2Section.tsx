import React from 'react';
import { CHAPTER_2_HEADER } from '../../content/chapter2Campaign';
import { SectionMarker } from '../shared/SectionMarker';
import { StarfieldDataCanvas } from './StarfieldDataCanvas';
import { DnaProcessScrolly } from './DnaProcessScrolly';
import { DnaAlignmentLab } from './DnaAlignmentLab';
import { DarkroomRestoration } from './DarkroomRestoration';

export const Chapter2Section: React.FC = () => {
  return (
    <section
      id="chapter-2"
      data-theme="charcoal"
      data-theme-target="charcoal"
      data-ambient="ch2"
      className="bg-[var(--bg-charcoal)] text-[var(--ink-on-dark)] border-b border-[var(--rule-dark)]"
    >
      <div className="editorial-container pt-20 md:pt-28">
        <SectionMarker
          code={CHAPTER_2_HEADER.code}
          title={CHAPTER_2_HEADER.title}
          subtitle={CHAPTER_2_HEADER.subtitle}
          accent="brass"
        />
      </div>

      <StarfieldDataCanvas />
      <DnaProcessScrolly />
      <DnaAlignmentLab />
      <DarkroomRestoration />
    </section>
  );
};
