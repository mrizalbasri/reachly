import { Link, useLocation } from '@tanstack/react-router'
import {
  LayoutDashboard,
  Users,
  SquareKanban,
  Megaphone,
  BarChart2,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react'

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const location = useLocation()
  const currentPath = location.pathname

  const navItems = [
    {
      label: 'Dasbor',
      shortLabel: 'Dasbor',
      path: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Direktori KOL',
      shortLabel: 'KOL',
      path: '/kol-directory',
      icon: Users,
    },
    {
      label: 'Pipeline Proyek',
      shortLabel: 'Pipeline',
      path: '/pipeline',
      icon: SquareKanban,
    },
    {
      label: 'Kampanye',
      shortLabel: 'Kampanye',
      path: '/campaigns',
      icon: Megaphone,
    },
    {
      label: 'Analisis ROI',
      shortLabel: 'Analisis',
      path: '/analytics',
      icon: BarChart2,
    },
  ]

  const isActivePath = (path: string) =>
    currentPath.startsWith(path) || (path === '/dashboard' && currentPath === '/')

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between">
      {/* Top Header & Brand */}
      <div className="space-y-6 min-h-0 overflow-y-auto">
        <div
          className={`flex items-center justify-between py-4 border-b border-[#EEEEF0]/80 ${
            isCollapsed ? 'flex-col gap-2 px-2' : 'px-3.5'
          }`}
        >
          <Link
            to="/dashboard"
            className={`flex items-center gap-3 group overflow-hidden ${
              isCollapsed ? 'justify-center w-full' : ''
            }`}
          >
            <img
              src="/logo.webp"
              alt="Reachly Logo"
              className="w-9 h-9 rounded-xl shadow-xs transition-transform group-hover:scale-105 shrink-0 object-contain"
            />
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-extrabold text-lg tracking-tight text-[#1C1C1E] leading-none">
                  Reach<span className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">ly</span>
                </span>
                <span className="text-[10px] font-medium text-[#8E8E93] mt-0.5 truncate">
                  KOL Workspace
                </span>
              </div>
            )}
          </Link>

          {/* Desktop Toggle Button */}
          <button
            onClick={onToggle}
            className="flex items-center justify-center w-7 h-7 rounded-lg text-[#8E8E93] hover:text-[#1C1C1E] hover:bg-gray-100 transition-colors"
            title={isCollapsed ? 'Perluas Sidebar (⌘B)' : 'Lipat Sidebar (⌘B)'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Section */}
        <nav className="px-3 space-y-1">
          <div className={`px-2 mb-2 text-[10px] font-semibold text-[#8E8E93] uppercase tracking-wider ${isCollapsed ? 'text-center text-[9px]' : ''}`}>
            {isCollapsed ? '•••' : 'Menu Utama'}
          </div>
          {navItems.map((item) => {
            const isActive = isActivePath(item.path)
            const Icon = item.icon

            return (
              <Link
                key={item.path}
                to={item.path}
                    className={`relative flex items-center gap-3 px-3 py-2.5 text-xs font-medium rounded-xl transition-colors duration-150 group ${
                  isCollapsed ? 'justify-center px-0 w-10 h-10 mx-auto' : ''
                } ${
                  isActive
                    ? 'bg-[#7C3AED]/10 text-[#7C3AED] font-semibold shadow-2xs'
                    : 'text-[#8E8E93] hover:text-[#1C1C1E] hover:bg-gray-100/80'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#7C3AED] rounded-r-full" />
                )}
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-[#7C3AED]' : ''
                  }`}
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Footer: belum ada login, jadi "keluar" berarti kembali ke landing page */}
      <div className="p-3 border-t border-[#EEEEF0]/80 space-y-2 shrink-0">
        {!isCollapsed && (
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#EEEEF0]">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-logo-gradient text-white text-xs font-bold shrink-0">
              D
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1C1C1E] truncate">Workspace Demo</p>
              <p className="text-[10px] text-[#8E8E93] truncate">Data contoh, tanpa login</p>
            </div>
          </div>
        )}
        <Link
          to="/"
          aria-label="Keluar ke Beranda"
          title={isCollapsed ? 'Keluar ke Beranda' : undefined}
          className={`flex items-center gap-3 px-3 py-2.5 text-xs font-medium rounded-xl text-[#8E8E93] hover:text-red-600 hover:bg-red-50 transition-colors ${
            isCollapsed ? 'justify-center px-0 w-10 h-10 mx-auto' : ''
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span className="truncate">Keluar ke Beranda</span>}
        </Link>
      </div>
    </div>
  )

  return (
    <>
      {/* Bar navigasi bawah (HP) */}
      <nav
        aria-label="Menu utama"
        className="fixed inset-x-0 bottom-0 z-40 md:hidden pointer-events-none px-3 pt-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-white via-white/80 to-transparent"
      >
        <div className="pointer-events-auto max-w-md mx-auto grid grid-cols-5 p-1.5 rounded-[26px] bg-white/95 backdrop-blur-xl border border-[#EEEEF0] shadow-[0_8px_30px_rgba(124,58,237,0.14),0_2px_8px_rgba(0,0,0,0.05)]">
          {navItems.map((item) => {
            const isActive = isActivePath(item.path)
            const Icon = item.icon

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-1 h-15 text-[11px] leading-none active:scale-95 transition duration-200 ${
                  isActive ? 'text-[#7C3AED] font-bold' : 'text-[#6B6B70] font-medium'
                }`}
              >
                <span
                  className={`flex items-center justify-center w-13 h-8 rounded-full transition-all duration-200 ${
                    isActive ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/30' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.9} />
                </span>
                {item.shortLabel}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Desktop Sidebar (Sticky/Fixed) */}
      <aside
        className={`hidden md:block sticky top-0 h-screen bg-[#FBFBFC] border-r border-[#EEEEF0] shrink-0 transition-all duration-200 ease-in-out z-40 ${
          isCollapsed ? 'w-16' : 'w-60'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  )
}
