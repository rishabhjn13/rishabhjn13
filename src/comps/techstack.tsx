'use client';

import React, { useState } from 'react';
import type { TechCategory, TechItem, Proficiency } from '@/lib/portfolio.data';

const proficiencyConfig: Record<Proficiency, { label: string; color: string; bg: string; bar: number }> = {
  Expert:       { label: 'Expert',       color: '#0f0f0f', bg: 'rgba(15,15,15,0.07)',   bar: 100 },
  Advanced:     { label: 'Advanced',     color: '#2563eb', bg: 'rgba(37,99,235,0.08)',  bar: 78 },
  Intermediate: { label: 'Intermediate', color: '#d97706', bg: 'rgba(217,119,6,0.08)', bar: 52 },
  Learning:     { label: 'Learning',     color: '#16a34a', bg: 'rgba(22,163,74,0.08)', bar: 28 },
};

const SparkIcon = () => (
  <svg viewBox="0 0 16 16" className="w-[11px] h-[11px]" fill="currentColor">
    <path d="M8 0 L9.2 6.8 L16 8 L9.2 9.2 L8 16 L6.8 9.2 L0 8 L6.8 6.8Z" />
  </svg>
);

function TechCard({ item, index }: { item: TechItem; index: number }) {
  const [hovered, setHovered] = useState(false);
  const cfg = proficiencyConfig[item.proficiency];

  return (
    <div
      className="relative group bg-white border border-black/[0.08] rounded-[14px] p-4 flex flex-col gap-3 hover:border-black/[0.16] hover:shadow-[0_4px_24px_rgba(0,0,0,0.07)] transition-all duration-200 cursor-default opacity-0 animate-[fadeUp_0.55s_ease_forwards]"
      style={{ animationDelay: `${index * 0.06}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-[9px] bg-black/[0.04] border border-black/[0.07] flex items-center justify-center flex-shrink-0 overflow-hidden">
          <i className={`${item.icon} colored text-[18px]`} />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="font-medium text-[#0f0f0f] tracking-tight truncate" style={{ fontSize: '13.5px' }}>
            {item.name}
          </span>
          <span className="text-[#999]" style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px' }}>
            {item.years}yr{item.years !== 1 ? 's' : ''}
          </span>
        </div>
        <span
          className="ml-auto px-2 py-0.5 rounded-[5px] text-[10px] font-medium flex-shrink-0"
          style={{ fontFamily: "'DM Mono', monospace", color: cfg.color, background: cfg.bg, letterSpacing: '0.02em' }}
        >
          {cfg.label}
        </span>
      </div>

      <div className="h-[3px] rounded-full bg-black/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: hovered ? `${cfg.bar}%` : `${cfg.bar * 0.6}%`, background: cfg.color === '#0f0f0f' ? '#0f0f0f' : cfg.color, opacity: 0.6 }}
        />
      </div>

      {item.note && (
        <div
          className="text-[#888] transition-all duration-200"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '10.5px',
            lineHeight: 1.5,
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          }}
        >
          {item.note}
        </div>
      )}
    </div>
  );
}

function CategoryTab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-1.5 rounded-[8px] transition-all duration-150 whitespace-nowrap"
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: '12px',
        fontWeight: active ? 500 : 400,
        color: active ? '#0f0f0f' : '#999',
        background: active ? 'white' : 'transparent',
        border: active ? '1px solid rgba(0,0,0,0.1)' : '1px solid transparent',
        boxShadow: active ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      {label}
    </button>
  );
}

export default function TechStack({ categories }: { categories: TechCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  if (!categories.length) return null;

  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <section
      id="tech-stack"
      className="relative py-28 overflow-hidden"
      style={{
        fontFamily: "'Instrument Sans', sans-serif",
        backgroundColor: '#fafaf8',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }}
    >
      <div className="relative z-10 max-w-[1100px] mx-auto px-8">
        <div className="mb-14 opacity-0 animate-[fadeUp_0.6s_ease_forwards]">
          <div className="inline-flex items-center gap-2 mb-5" style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.15em', color: '#999', textTransform: 'uppercase' }}>
            <span className="w-7 h-px bg-[#999]" />
            Tech Stack
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-0 justify-between">
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(36px, 4.5vw, 54px)', lineHeight: 1.06, letterSpacing: '-0.025em', color: '#0f0f0f' }}>
              Tools I trust<br />
              <em style={{ fontStyle: 'italic', color: '#555' }}>to ship with</em>
            </h2>
            <div className="flex flex-wrap items-center gap-3 sm:pb-1">
              {(Object.keys(proficiencyConfig) as Proficiency[]).map((p) => (
                <div key={p} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: proficiencyConfig[p].color }} />
                  <span className="text-[#888]" style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px' }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-1 p-1 rounded-[12px] bg-black/[0.04] border border-black/[0.07] w-fit mb-10 flex-wrap opacity-0 animate-[fadeUp_0.6s_0.1s_ease_forwards]">
          {categories.map((cat) => (
            <CategoryTab key={cat.id} label={cat.label} active={active.id === cat.id} onClick={() => setActiveId(cat.id)} />
          ))}
        </div>

        <div key={active.id + '-desc'} className="mb-7 opacity-0 animate-[fadeUp_0.4s_ease_forwards]" style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: '#999' }}>
          {active.description}
        </div>

        <div key={active.id} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {active.items.map((item, i) => (
            <TechCard key={item.name} item={item} index={i} />
          ))}
          <div className="bg-transparent border border-dashed border-black/[0.12] rounded-[14px] p-4 flex flex-col items-center justify-center gap-2 opacity-0 animate-[fadeUp_0.55s_ease_forwards]" style={{ animationDelay: `${active.items.length * 0.06}s`, minHeight: '108px' }}>
            <SparkIcon />
            <span className="text-center text-[#bbb]" style={{ fontFamily: "'DM Mono', monospace", fontSize: '10.5px', lineHeight: 1.5 }}>
              More coming<br />soon...
            </span>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-black/[0.08] flex flex-wrap gap-8 opacity-0 animate-[fadeUp_0.6s_0.35s_ease_forwards]">
          {[
            { num: `${categories.reduce((a, c) => a + c.items.length, 0)}+`, label: 'Tools mastered' },
            { num: '3+', label: 'Years building' },
            { num: '5', label: 'Specialisations' },
          ].map(({ num, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '26px', lineHeight: 1, color: '#0f0f0f', letterSpacing: '-0.02em' }}>{num}</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11.5px', color: '#999' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </section>
  );
}
