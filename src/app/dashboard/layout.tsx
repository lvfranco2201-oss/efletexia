import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <div className="flex-1 ml-[264px] flex flex-col min-h-screen">
        <TopBar />
        <main className="flex-1 px-8 py-7 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
        <footer className="px-8 py-4 text-xs text-ink-3 border-t border-line flex items-center justify-between">
          <span>© 2026 Efletexia · Plataforma de Inteligencia Logística</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-ok pulse-dot" />
            Datos sincronizados
          </span>
        </footer>
      </div>
    </div>
  )
}
