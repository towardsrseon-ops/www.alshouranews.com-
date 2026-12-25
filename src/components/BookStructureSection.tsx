import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BOOK_PARTS, BOOK_STRUCTURE_INTRO, BOOK_STRUCTURE_OUTRO } from '../data/articleData';

interface BookStructureSectionProps {
  fontScaleClass: string;
}

export function BookStructureSection({ fontScaleClass }: BookStructureSectionProps) {
  const [selectedPart, setSelectedPart] = useState<string>('all');

  const visibleParts =
    selectedPart === 'all' ? BOOK_PARTS : BOOK_PARTS.filter((part) => part.id === selectedPart);

  return (
    <section id="book-structure" className="scroll-mt-24 my-10">
      <div className="border-b-2 border-[#197e3f] pb-2 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="bg-[#197e3f] text-white text-sm font-bold px-3.5 py-1.5 inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>البناء الفكري لكتاب «خارج حدود المألوف»</span>
          </span>
        </div>
        <span className="text-xs text-neutral-600 font-semibold tabular-nums">
          4 أقسام رئيسية · 20 فصلًا مقترحًا
        </span>
      </div>

      <p className={`${fontScaleClass} text-[#292524] leading-[1.9] mb-5`}>{BOOK_STRUCTURE_INTRO}</p>

      {/* Interactive segmented filter tabs */}
      <div
        role="tablist"
        aria-label="تصفية أقسام الكتاب"
        className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 border border-neutral-200 rounded-sm mb-6 no-print"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedPart === 'all'}
          onClick={() => setSelectedPart('all')}
          className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedPart === 'all'
              ? 'bg-white text-[#1c1917] shadow-sm'
              : 'text-neutral-600 hover:text-[#1c1917]'
          }`}
        >
          جميع الأقسام (20)
        </button>
        {BOOK_PARTS.map((part) => (
          <button
            key={part.id}
            type="button"
            role="tab"
            aria-selected={selectedPart === part.id}
            onClick={() => setSelectedPart(part.id)}
            className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === part.id
                ? 'bg-white text-[#197e3f] shadow-sm'
                : 'text-neutral-600 hover:text-[#1c1917]'
            }`}
          >
            {part.partLabel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleParts.map((part) => (
          <div
            key={part.id}
            className={`bg-[#fafafa] border border-neutral-200 rounded-sm p-5 ${
              visibleParts.length === 1 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="border-b border-neutral-200 pb-3 mb-3">
              <div className="text-xs font-bold text-[#197e3f] mb-1">{part.partLabel}</div>
              <h3 className="text-lg font-extrabold text-[#1c1917]">{part.title}</h3>
            </div>
            <ul className="divide-y divide-neutral-200/80">
              {part.chapters.map((chapter) => (
                <li key={chapter.number} className="py-2.5 flex items-baseline gap-3">
                  <span className="text-xs font-extrabold text-[#b5272d] tabular-nums shrink-0">
                    {chapter.number}
                  </span>
                  <span className="text-sm font-semibold text-[#292524] leading-relaxed">
                    {chapter.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className={`${fontScaleClass} text-[#292524] leading-[1.9] mt-5`}>{BOOK_STRUCTURE_OUTRO}</p>
    </section>
  );
}
