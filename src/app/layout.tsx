import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Maths-Visuals | Learn Mathematics Through Animations',
  description:
    'Interactive mathematics learning platform with beautiful animations and real-life applications. Learn algebra, geometry, and trigonometry visually.',
  keywords: [
    'mathematics',
    'learning',
    'animations',
    'algebra',
    'geometry',
    'education',
    'interactive',
  ],
  authors: [{ name: 'Maths-Visuals Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="preload"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-50">
        <div className="flex flex-col min-h-screen">
          <main className="flex-1">{children}</main>

          <footer className="mt-12 border-t border-gray-200 bg-gray-50 py-8 dark:border-gray-800 dark:bg-gray-900">
            <div className="mx-auto max-w-6xl px-4 text-center text-sm text-gray-600 dark:text-gray-400">
              <p>
                Made with ❤️ for students and learners everywhere | Maths-Visuals © 2026
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
