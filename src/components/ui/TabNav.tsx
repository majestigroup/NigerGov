'use client';

import { useState } from 'react';

export default function TabNav({
  tabs,
  defaultTab,
  onChange,
}: {
  tabs: string[];
  defaultTab?: string;
  onChange?: (tab: string) => void;
}) {
  const [active, setActive] = useState(defaultTab || tabs[0]);

  return (
    <div className="flex gap-1 bg-cream-dark rounded-lg p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => { setActive(tab); onChange?.(tab); }}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            active === tab
              ? 'bg-white text-text-primary shadow-sm'
              : 'text-text-muted hover:text-text-secondary'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
