'use client'

import BentoCard from './BentoCard'
import { Code2 } from 'lucide-react'
import { motion } from 'framer-motion'

const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs']
  },
  {
    category: 'Web3',
    skills: ['Solidity', 'Ethers.js', 'Web3.js', 'Smart Contracts', 'DeFi']
  },
  {
    category: 'Tools',
    skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Linux']
  },
]

export default function Skills() {
  return (
    <BentoCard 
      icon={Code2} 
      title="Skills" 
      className="lg:col-span-2"
    >
      <div className="space-y-4 mt-2">
        {skillCategories.map((cat, catIndex) => (
          <div key={cat.category}>
            <h3 className="text-sm font-semibold text-primary mb-2">{cat.category}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                  whileHover={{ scale: 1.1 }}
                  className="text-sm px-3 py-1 rounded-lg bg-secondary text-secondary-foreground border border-border"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  )
}