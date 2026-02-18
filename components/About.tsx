'use client'

import BentoCard from './BentoCard'
import { User } from 'lucide-react'

export default function About() {
  return (
    <BentoCard 
      icon={User} 
      title="About Me" 
      className="md:col-span-2"
      gradient
    >
      <p className="text-muted-foreground leading-relaxed">
        I'm a passionate full-stack developer with a strong focus on Web3 technologies and blockchain development. 
        With {new Date().getFullYear() - 2021} years of experience, I specialize in building modern, scalable web applications 
        using React, Next.js, and Node.js. I have a deep interest in decentralized technologies and have worked on 
        various blockchain projects involving smart contracts, DeFi protocols, and NFT platforms.
      </p>
      <p className="text-muted-foreground leading-relaxed mt-4">
        I love solving complex problems, contributing to open-source projects, and staying up-to-date with the latest 
        technologies. When I'm not coding, you can find me exploring new blockchain protocols or writing technical articles.
      </p>
    </BentoCard>
  )
}