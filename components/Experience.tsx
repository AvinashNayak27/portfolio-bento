'use client'

import BentoCard from './BentoCard'
import { Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Senior Full-stack Developer',
    company: 'Web3 Startup',
    period: '2024 - Present',
    description: 'Leading development of decentralized applications and smart contract integrations.',
    skills: ['React', 'Solidity', 'Web3.js', 'Node.js']
  },
  {
    title: 'Full-stack Developer',
    company: 'Tech Company',
    period: '2022 - 2024',
    description: 'Built scalable web applications and APIs serving thousands of users.',
    skills: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS']
  },
  {
    title: 'Junior Developer',
    company: 'Startup',
    period: '2021 - 2022',
    description: 'Developed frontend components and contributed to backend services.',
    skills: ['React', 'Express', 'MongoDB', 'REST APIs']
  },
]

export default function Experience() {
  return (
    <BentoCard 
      icon={Briefcase} 
      title="Experience" 
      className="md:col-span-2 lg:col-span-3"
    >
      <div className="space-y-6 mt-2">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border-l-2 border-primary pl-4 py-2"
          >
            <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
            <p className="text-primary">{exp.company}</p>
            <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
            <p className="text-muted-foreground text-sm mb-3">{exp.description}</p>
            <div className="flex flex-wrap gap-2">
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </BentoCard>
  )
}