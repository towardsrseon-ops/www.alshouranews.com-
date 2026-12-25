import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import {
  ARTICLE_SECTIONS,
  BOOK_PARTS,
  BREAKING_NEWS_TICKER,
  MOST_READ_STORIES,
  OPINION_STORIES,
  PortalStory,
} from '../data/articleData';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectStory: (story: PortalStory) => void;
}

export function SearchOverlay({ open, onClose, onSelectStory }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const articleMatches = ARTICLE_SECTIONS.filter(
      (s) => s.heading.toLowerCase().includes(q) || s.paragraphs.some((p) => p.toLowerCase().includes(q))
    ).map((s) => ({
      type: 'section' as const,
      id: s.id,
      title: s.heading,
      meta: 'داخل المقال الرئيسي',
    }));

    const chapterMatches = BOOK_PARTS.flatMap((part) =>
      part.chapters
        .filter((ch) => ch.title.toLowerCase().includes(q) || part.title.toLowerCase().includes(q))
        .map((ch) => ({
          type: 'section' as const,
          id: 'book-structure',
          title: ch.title,
          meta: `${part.partLabel}: ${part.title}`,
        }))
    );

    const storyMatches = [...BREAKING_NEWS_TICKER, ...MOST_READ_STORIES, ...OPINION_STORIES]
      .filter((st) => st.title.toLowerCase().includes(q) || st.category.toLowerCase().includes(q))
      .filter((st, i, arr) => arr.findIndex((x) => x.id === st.id) === i)
      .map((st) => ({
        type: 'story' as const,
        id: st.id,
        title: st.title,
        meta: `${st.category} · ${st.timeAgo}`,
        story: st,
      }));

    return [...articleMatches, ...chapterMatches, ...storyMatches].slice(0, 10);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1f2226]/95 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="البحث في الشبيبة"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-neutral-200 px-4 h-14 gap-3">
          <Search className="w-5 h-5 text-[#b5272d] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في المقال، فصول الكتاب، أو أخبار الشبيبة..."
            className="flex-1 text-base text-[#1c1917] placeholder:text-neutral-400 outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-neutral-100 text-neutral-600 cursor-pointer"
            aria-label="إغلاق البحث"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!query.trim() ? (
            <div className="text-sm text-neutral-600 py-4 text-center">
              جرّب البحث عن: «خارج حدود المألوف»، «الحرية الفكرية»، «الفشل»، أو «الذهب»
            </div>
          ) : results.length === 0 ? (
            <div className="text-sm text-neutral-600 py-6 text-center">
              لا توجد نتائج مطابقة لـ «{query}»
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {results.map((item) => (
                <li key={`${item.type}-${item.id}-${item.title}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      if (item.type === 'section') {
                        const el = document.getElementById(item.id);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      } else if (item.story) {
                        onSelectStory(item.story);
                      }
                    }}
                    className="w-full text-right py-3 px-2 hover:bg-neutral-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#b5272d] mb-0.5">{item.meta}</div>
                      <div className="text-sm font-bold text-[#1c1917] truncate">{item.title}</div>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

interface StoryPreviewModalProps {
  story: PortalStory | null;
  onClose: () => void;
}

export function StoryPreviewModal({ story, onClose }: StoryPreviewModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && story) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-sm overflow-hidden shadow-2xl border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-3 text-white flex items-center justify-between"
          style={{ backgroundColor: story.categoryColor }}
        >
          <span className="text-sm font-extrabold">{story.category}</span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-sm hover:bg-black/15 text-white cursor-pointer"
            aria-label="إغلاق المعاينة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">
          <div className="text-xs font-semibold text-neutral-500 mb-2">
            نُشر {story.timeAgo} · الشبيبة
          </div>
          <h3 className="text-xl font-extrabold text-[#1c1917] leading-snug mb-4">{story.title}</h3>
          <p className="text-sm text-[#292524] leading-[1.85] mb-6">{story.summary}</p>
          <div className="flex items-center justify-end gap-2 pt-4 border-t border-neutral-200">
            <button
              type="button"
              onClick={() => {
                onClose();
                const el = document.getElementById('article-start');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-4 py-2 text-xs font-bold bg-[#1f2226] text-white hover:bg-[#b5272d] rounded-sm transition-colors cursor-pointer"
            >
              العودة إلى المقال الرئيسي
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
