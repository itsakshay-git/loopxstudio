import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import PreloaderWrapper from './components/PreloaderWrapper'
import { ReactLenis } from "lenis/react"

export const metadata = {
  title: 'LoopxStudio — Brand Designer',
  description: 'LoopxStudio — Brand strategy, visual storytelling, and graphic design.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PreloaderWrapper>
        <ReactLenis root>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ReactLenis>
        </PreloaderWrapper>
      </body>
    </html>
  )
}
