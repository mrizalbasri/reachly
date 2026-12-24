import { useState } from 'react'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import { LogOut, Search } from 'lucide-react'
import { NotificationBell } from './notification-bell'

export default function TopHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const currentPath = location.pathname
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const getPageTitle = (path: string) => {
    if (path.startsWith('/kol-directory')) return 'Direktori KOL'
    if (path.startsWith('/pipeline')) return 'Pipeline Proyek'
    if (path.startsWith('/campaigns')) return 'Kampanye'
    if (path.startsWith('/analytics')) return 'Analisis ROI'
    return 'Dasbor Utama'
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = String(new FormData(e.currentTarget).get('q') ?? '').trim()
    setIsSearchOpen(false)
    navigate({ to: '/kol-directory', search: { q } })
  }

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/80 backdrop-blur-md border-b border-[#EEEEF0] px-4 md:px-6 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Logo (HP) & Page Title */}
        <div className="flex items-center gap-3">
          <img src="/logo.webp" alt="" className="md:hidden w-9 h-9 rounded-xl object-contain" />

          <div className="flex flex-col">
            <p className="text-sm md:text-base font-bold text-[#1C1C1E] tracking-tight">
              {getPageTitle(currentPath)}
            </p>
          </div>
        </div>

        {/* Right: Global Search & User Controls */}
        <div className="flex items-center gap-3">
          <form
            role="search"
            className="relative hidden sm:block"
            onSubmit={handleSearch}
          >
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E8E93]" />
            <input
              type="search"
              name="q"
              aria-label="Cari KOL"
              placeholder="Cari nama KOL, lalu Enter"
              className="pl-9 pr-4 py-1.5 text-xs bg-[#FBFBFC] border border-[#EEEEF0] rounded-full w-52 md:w-64 focus:outline-none focus:bg-white focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-all shadow-2xs"
            />
          </form>

          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label="Cari KOL"
            aria-expanded={isSearchOpen}
            className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full border border-[#EEEEF0] bg-white text-[#8E8E93] shadow-2xs active:scale-95 transition-all"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            to="/"
            aria-label="Keluar ke Beranda"
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-[#EEEEF0] bg-white text-[#8E8E93] shadow-2xs active:scale-95 transition-all"
          >
            <LogOut className="w-4 h-4" />
          </Link>

          <NotificationBell />
        </div>
      </div>

      {/* Pencarian di HP (text-base supaya iOS tidak zoom otomatis) */}
      {isSearchOpen && (
        <form role="search" className="relative sm:hidden mt-3" onSubmit={handleSearch}>
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E8E93]" />
          <input
            autoFocus
            type="search"
            name="q"
            aria-label="Cari KOL"
            placeholder="Cari nama KOL"
            enterKeyHint="search"
            className="w-full pl-10 pr-4 py-2 text-base bg-[#FBFBFC] border border-[#EEEEF0] rounded-full focus:outline-none focus:bg-white focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
          />
        </form>
      )}
    </header>
  )
}
