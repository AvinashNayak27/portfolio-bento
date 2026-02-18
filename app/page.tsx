import BentoGrid from '@/components/BentoGrid'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Achievements from '@/components/Achievements'
import Contact from '@/components/Contact'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Hero />
        
        <BentoGrid>
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Achievements />
          <Contact />
        </BentoGrid>
      </div>
      
      <footer className="text-center py-8 text-muted-foreground">
        <p>© 2026 Avinash Nayak. Built with Next.js 14, Tailwind CSS & Framer Motion</p>
      </footer>
    </main>
  )
}