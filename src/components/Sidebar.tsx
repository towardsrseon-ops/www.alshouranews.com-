import { useState } from 'react';
import { BookOpen, Newspaper, User } from 'lucide-react';
import {
  AUTHOR_IMAGE_PATH,
  MOST_READ_STORIES,
  OPINION_STORIES,
  PortalStory,
  TOC_ITEMS,
} from '../data/articleData';

interface SidebarProps {
  activeSectionId: string;
  onSelectStory: (story: PortalStory) => void;
}

export function Sidebar({ activeSectionId, onSelectStory }: SidebarProps) {
  const [imgError, setImgError] = useState(false);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="space-y-6 lg:sticky lg:top-20">
      {/* Author quick dossier card */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="border-b border-neutral-200 bg-[#f8f9fa] px-4 py-2.5 flex items-center gap-2">
          <User className="w-4 h-4 text-[#b5272d]" aria-hidden="true" />
          <h2 className="text-sm font-extrabold text-[#1c1917]">بطاقة الكاتب</h2>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-sm overflow-hidden bg-neutral-200 shrink-0 border border-neutral-200">
              {!imgError ? (
                <img
                  src={AUTHOR_IMAGE_PATH}
                  alt="سجاد حسن شمير الغياض"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-neutral-100 text-neutral-500">
                  <User className="w-7 h-7" aria-hidden="true" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-[#1c1917] leading-snug">
                سجاد حسن شمير الغياض
              </div>
              <div className="text-xs text-neutral-600 mt-0.5">كاتب ومؤلف · مواليد 24 سبتمبر 1997</div>
            </div>
          </div>

          <dl className="divide-y divide-neutral-200/80 text-xs">
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-neutral-500 font-semibold">المشروع المقترح</dt>
              <dd className="text-[#1c1917] font-bold">خارج حدود المألوف</dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-neutral-500 font-semibold">العنوان الإنجليزي</dt>
              <dd className="text-[#1c1917] font-semibold" dir="ltr">
                Beyond the Familiar
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <dt className="text-neutral-500 font-semibold">الهيكل المقترح</dt>
              <dd className="text-[#1c1917] font-bold tabular-nums">4 أقسام · 20 فصلًا</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => handleJump('author-bio')}
            className="mt-4 w-full py-2 px-3 bg-[#1f2226] hover:bg-[#b5272d] text-white text-xs font-bold rounded-sm transition-colors cursor-pointer"
          >
            عرض السيرة التعريفية الكاملة
          </button>
        </div>
      </div>

      {/* Table of Contents */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden no-print">
        <div className="border-b border-neutral-200 bg-[#f8f9fa] px-4 py-2.5 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#197e3f]" aria-hidden="true" />
          <h2 className="text-sm font-extrabold text-[#1c1917]">محاور المقال</h2>
        </div>
        <nav aria-label="فهرس المقال" className="divide-y divide-neutral-100">
          {TOC_ITEMS.map((item, idx) => {
            const isActive = activeSectionId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`w-full text-right px-4 py-2.5 flex items-center gap-2.5 text-xs transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#b5272d]/8 text-[#b5272d] font-extrabold'
                    : 'text-[#292524] hover:bg-neutral-50 font-semibold'
                }`}
              >
                <span className="tabular-nums text-[11px] opacity-70 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Most Read block matching Al Shabiba's header.title style */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="border-b-2 border-[#b5272d] px-4 py-2.5 flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#1c1917]">الاكثر قراءة</h2>
          <span className="text-[11px] font-bold text-[#b5272d]">الشبيبة</span>
        </div>
        <div className="divide-y divide-neutral-200/80">
          {MOST_READ_STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectStory(story)}
              className="w-full text-right p-4 flex items-start gap-3 hover:bg-neutral-50 transition-colors cursor-pointer group"
            >
              <span
                className="w-9 h-9 rounded-sm shrink-0 flex items-center justify-center text-white text-sm font-black tabular-nums"
                style={{ backgroundColor: story.categoryColor }}
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-neutral-500 mb-1">
                  {story.category} · {story.timeAgo}
                </div>
                <div className="text-sm font-bold text-[#1c1917] group-hover:text-[#b5272d] transition-colors leading-snug">
                  {story.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Opinion & Analysis block */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="bg-[#197e3f] text-white px-4 py-2.5 flex items-center gap-2">
          <Newspaper className="w-4 h-4" aria-hidden="true" />
          <h2 className="text-sm font-extrabold">مقالات رأي وتحليلات</h2>
        </div>
        <div className="divide-y divide-neutral-200/80">
          {OPINION_STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectStory(story)}
              className="w-full text-right p-4 hover:bg-neutral-50 transition-colors cursor-pointer group block"
            >
              <div className="text-[11px] font-semibold text-neutral-500 mb-1">
                {story.category} · {story.timeAgo}
              </div>
              <div className="text-sm font-bold text-[#1c1917] group-hover:text-[#197e3f] transition-colors leading-snug">
                {story.title}
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
