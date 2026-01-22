import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { EditedEntitiesProvider } from '@/contexts/EditedEntitiesContext'
import './globals.css'

export const metadata: Metadata = {
  title: 'Policy Radar - AI-Powered Policy Compliance Analysis',
  description: 'Instant policy audits with clear fixes. Reduce review time by 65-75% and fines/disputes by up to 40%.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <EditedEntitiesProvider>
          {children}
        </EditedEntitiesProvider>
        <Analytics />
      </body>
    </html>
  )
}
