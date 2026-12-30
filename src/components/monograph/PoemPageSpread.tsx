import type { PoemInterlude } from '../../types/monograph';

interface PoemPageSpreadProps {
  poem: PoemInterlude;
  className?: string;
}

export function PoemPageSpread({ poem, className = '' }: PoemPageSpreadProps) {
  return (
    <article
      className={`border border-[#DDD6C6] bg-[#FAF7F0] px-6 py-10 md:px-10 md:py-12 ${className}`}
    >
      <div className="mx-auto max-w-[440px] text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8B2E26]">
          SÁNG TÁC VĂN HỌC GỐC
        </p>

        <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#171614] md:text-[26px]">
          {poem.title}
        </h3>

        <div className="mx-auto my-6 h-[1px] w-8 bg-[#8B2E26]" />

        <div className="space-y-6 text-left">
          {poem.stanzas.map((stanza, sIdx) => (
            <div key={sIdx} className="space-y-1.5">
              {stanza.map((line, lIdx) => (
                <p
                  key={lIdx}
                  className="font-serif text-[17px] italic leading-[1.85] text-[#2B2823]"
                >
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <p className="mt-8 text-right font-mono text-[11px] tracking-[0.12em] text-[#6B645B]">
          — {poem.authorNote}
        </p>
      </div>
    </article>
  );
}
