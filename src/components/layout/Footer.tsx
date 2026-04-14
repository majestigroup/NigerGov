import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-header-dark text-white/60 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-niger-orange flex items-center justify-center">
                <span className="text-white font-bold text-xs">NG</span>
              </div>
              <span className="text-white font-heading font-bold">NigerGov</span>
            </div>
            <p className="text-sm leading-relaxed">
              Plateforme citoyenne dédiée à la transparence et à la redevabilité du gouvernement nigérien.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/officiels" className="hover:text-white transition-colors">Officiels</Link></li>
              <li><Link href="/institutions" className="hover:text-white transition-colors">Institutions</Link></li>
              <li><Link href="/conflits" className="hover:text-white transition-colors">Conflits d&apos;intérêts</Link></li>
              <li><Link href="/nominations" className="hover:text-white transition-colors">Nominations</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">À propos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/methodologie" className="hover:text-white transition-colors">Méthodologie</Link></li>
              <li><Link href="/a-propos" className="hover:text-white transition-colors">Qui sommes-nous</Link></li>
            </ul>
          </div>

          {/* Data */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Données ouvertes</h4>
            <p className="text-sm mb-3">Téléchargez nos données en formats ouverts.</p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-white/10 rounded text-xs font-mono">JSON</span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs font-mono">CSV</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} NigerGov. Données compilées à partir de sources publiques.
          </p>
          <p className="text-xs">
            Projet citoyen indépendant — aucune affiliation gouvernementale
          </p>
        </div>
      </div>
    </footer>
  );
}
