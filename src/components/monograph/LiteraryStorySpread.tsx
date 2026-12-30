import type { LiteraryEssayOrStory } from '../../types/monograph';

interface LiteraryStorySpreadProps {
  item: LiteraryEssayOrStory;
  className?: string;
}

const GENRE_LABELS: Record<LiteraryEssayOrStory['genre'], string> = {
  'tuy-but': 'Tùy bút văn học',
  'truyen-ngan': 'Truyện ngắn',
  'tan-van': 'Tản văn',
  'tieu-luan-van-hoa': 'Tiểu luận văn hóa',
};

export function LiteraryStorySpread({
  item,
  className = '',
}: LiteraryStorySpreadProps) {
  let seenFirstParagraph = false;

  return (
    <article
      className={`border border-[#DDD6C6] bg-[#FAF7F0] p-6 md:p-10 ${className}`}
    >
      <header className="border-b border-[#E5DEC9] pb-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="border border-[#8B2E26]/40 bg-[#8B2E26]/10 px-2 py-0.5 text-[#8B2E26]">
            SÁNG TÁC VĂN HỌC GỐC
          </span>
          <span className="text-[#6B645B]">// {GENRE_LABELS[item.genre]}</span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-medium leading-tight text-[#171614] md:text-[28px]">
          {item.title}
        </h3>

        {item.epigraph ? (
          <p className="mt-2 font-serif text-base italic text-[#5C5852]">
            {item.epigraph}
          </p>
        ) : null}

        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B645B]">
          Tác giả: {item.authorLabel}
        </p>
      </header>

      <div className="mt-6 space-y-5 font-serif text-[17px] leading-[1.85] text-[#26231F]">
        {item.paragraphs.map((para, idx) => {
          if (para.trim() === '***') {
            return (
              <div
                key={idx}
                className="py-2 text-center font-mono text-xs tracking-[0.6em] text-[#8B2E26]"
                aria-hidden="true"
              >
                * * *
              </div>
            );
          }

          const isDropCap = !seenFirstParagraph;
          seenFirstParagraph = true;

          return (
            <p
              key={idx}
              className={
                isDropCap
                  ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.4rem] first-letter:font-semibold first-letter:leading-[0.82] first-letter:text-[#8B2E26]'
                  : ''
              }
            >
              {para}
            </p>
          );
        })}
      </div>

      {item.disclaimerNote ? (
        <footer className="mt-8 border-t border-[#E5DEC9] pt-4">
          <p className="font-mono text-[11px] leading-relaxed text-[#6B645B]">
            <span className="font-semibold uppercase tracking-[0.12em] text-[#8B2E26]">
              Ghi chú sáng tác:{' '}
            </span>
            {item.disclaimerNote}
          </p>
        </footer>
      ) : null}
    </article>
  );
}
