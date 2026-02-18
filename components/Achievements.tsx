'use client'

import BentoCard from './BentoCard'
import { Trophy } from 'lucide-react'
import { motion } from 'framer-motion'

const achievements = [
  {
    title: '100+ GitHub Repositories',
    description: 'Active open-source contributor with diverse project portfolio',
    icon: '🚀'
  },
  {
    title: 'Web3 Innovator',
    description: 'Built multiple DeFi and NFT platforms',
    icon: '⛓️'
  },
  {
    title: 'Full-stack Expertise',
    description: 'Proficient in modern web technologies and frameworks',
    icon: '💻'
  },
  {
    title: 'Community Builder',
    description: 'Active in tech communities and knowledge sharing',
    icon: '👥'
  },
]

export default function Achievements() {
  return (
    <BentoCard 
      icon={Trophy} 
      title="Achievements" 
      className="lg:col-span-2"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/50 border border-border"
          >
            <div className="text-3xl mb-2">{achievement.icon}</div>
            <h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3>
            <p className="text-sm text-muted-foreground">{achievement.description}</p>
          </motion.div>
        ))}
      </div>
    </BentoCard>
  )
}