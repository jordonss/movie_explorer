import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-zinc-900 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/movies" className="text-red-500 font-bold text-xl tracking-tight">
          🎬 Movie Explorer
        </Link>
        <nav className="flex gap-6">
          <Link href="/movies" className="text-zinc-300 hover:text-white transition-colors">
            Фильмы
          </Link>
          <Link href="/favorites" className="text-zinc-300 hover:text-white transition-colors">
            Избранное
          </Link>
        </nav>
      </div>
    </header>
  );
}