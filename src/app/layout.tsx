import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Efletexia | Centro de Inteligencia Logística',
  description: 'Plataforma analítica de Efletexia para la toma de decisiones logísticas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-surface text-ink`}>
        {children}
      </body>
    </html>
  )
}
