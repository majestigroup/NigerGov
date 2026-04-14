'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { officials } from '@/lib/data';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof officials>([]);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      const q = query.toLowerCase();
      const filtered = officials.filter(
        (o) =>
          `${o.prenom} ${o.nom}`.toLowerCase().includes(q) ||
          o.titre.toLowerCase().includes(q) ||
          o.institution.toLowerCase().includes(q) ||
          o.poste.toLowerCase().includes(q)
      );
      setResults(filtered);
      setIsOpen(true);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-md">
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          placeholder="Rechercher un officiel, institution..."
          className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder-white/40 focus:bg-white/15 focus:border-white/30 focus:outline-none"
        />
      </div>
      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-border overflow-hidden z-50">
          {results.map((o) => (
            <Link
              key={o.slug}
              href={`/officiels/${o.slug}`}
              onClick={() => { setIsOpen(false); setQuery(''); }}
              className="flex items-center gap-3 px-4 py-3 hover:bg-cream transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-header-dark text-white flex items-center justify-center text-xs font-bold shrink-0">
                {o.prenom[0]}{o.nom[0]}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{o.titre} {o.prenom} {o.nom}</p>
                <p className="text-xs text-text-muted truncate">{o.poste}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
