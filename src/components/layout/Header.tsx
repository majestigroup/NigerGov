'use client';

import Link from 'next/link';
import { useState } from 'react';
import SearchBar from '@/components/ui/SearchBar';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/officiels', label: 'Officiels' },
  { href: '/institutions', label: 'Institutions' },
  { href: '/conflits', label: 'Conflits' },
  { href: '/nominations', label: 'Nominations' },
  { href: '/a-propos', label: 'À propos' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-header-dark text-white sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between">
          <p className="text-xs text-white/50">Plateforme citoyenne de transparence gouvernementale — Niger</p>
          <Link href="/methodologie" className="text-xs text-white/50 hover:text-white/80">
            Méthodologie
          </Link>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-niger-orange flex items-center justify-center">
              <span className="text-white font-bold text-sm font-heading">NG</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-heading font-bold tracking-tight">NigerGov</span>
              <span className="block text-[10px] text-white/50 -mt-1 tracking-widest uppercase">Transparence</span>
            </div>
          </Link>

          {/* Search - desktop */}
          <div className="hidden lg:block flex-1 max-w-md mx-8">
            <SearchBar />
          </div>

          {/* Nav - desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/70 hover:text-white"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10">
          <div className="px-4 py-3">
            <SearchBar />
          </div>
          <nav className="px-4 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-md"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
