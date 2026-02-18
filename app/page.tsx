import BentoGrid from '@/components/BentoGrid'
import BentoCard from '@/components/BentoCard'
import { Github, Linkedin, Mail, Code2, Briefcase, User } from 'lucide-react'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      {/* Hero Section */}
      <div className="mb-12 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Avinash Nayak
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80">
          Full Stack Developer & Creative Builder
        </p>
      </div>

      {/* Bento Grid */}
      <BentoGrid>
        {/* About Card */}
        <BentoCard
          className="bento-card-lg"
          title="About Me"
          icon={<User className="w-6 h-6" />}
        >
          <p className="text-foreground/70">
            Passionate developer focused on building beautiful, functional web experiences.
            Specializing in modern JavaScript frameworks and creating intuitive user interfaces.
          </p>
        </BentoCard>

        {/* Skills Card */}
        <BentoCard
          className="bento-card-sm"
          title="Skills"
          icon={<Code2 className="w-6 h-6" />}
        >
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="px-3 py-1 bg-accent rounded-full text-sm">Next.js</span>
            <span className="px-3 py-1 bg-accent rounded-full text-sm">React</span>
            <span className="px-3 py-1 bg-accent rounded-full text-sm">TypeScript</span>
            <span className="px-3 py-1 bg-accent rounded-full text-sm">Tailwind</span>
          </div>
        </BentoCard>

        {/* Projects Card */}
        <BentoCard
          className="bento-card-md"
          title="Featured Projects"
          icon={<Briefcase className="w-6 h-6" />}
        >
          <div className="space-y-3 mt-4">
            <div className="p-3 bg-accent/50 rounded-lg">
              <h4 className="font-semibold">Portfolio Website</h4>
              <p className="text-sm text-foreground/70">Modern bento-style portfolio with Next.js</p>
            </div>
            <div className="p-3 bg-accent/50 rounded-lg">
              <h4 className="font-semibold">Coming Soon</h4>
              <p className="text-sm text-foreground/70">More projects on the way!</p>
            </div>
          </div>
        </BentoCard>

        {/* Contact Card */}
        <BentoCard
          className="bento-card-xl"
          title="Get In Touch"
        >
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href="https://github.com/AvinashNayak27"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="mailto:your.email@example.com"
              className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>
          </div>
        </BentoCard>
      </BentoGrid>

      {/* Footer */}
      <footer className="mt-16 text-center text-foreground/60 text-sm">
        <p>© 2026 Avinash Nayak. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </div>
  )
}
