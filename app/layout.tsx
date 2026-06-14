import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Expiry Watchdog — Never let API keys expire unexpectedly',
  description: 'Monitor API key expiration dates and get alerts before they expire. Built for DevOps engineers and startup CTOs.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="33366c9a-303f-4ba2-a109-22e08b52a768"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
