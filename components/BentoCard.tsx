'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'
import clsx from 'clsx'

interface BentoCardProps {
  children: ReactNode
  className?: string
  icon?: LucideIcon
  title?: string
  gradient?: boolean
}

export default function BentoCard({ 
  children, 
  className, 
  icon: Icon,
  title,
  gradient = false 
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={clsx(
        'relative overflow-hidden rounded-2xl border border-border p-6',
        'bg-card backdrop-blur-sm',
        'hover:shadow-xl hover:shadow-primary/10 transition-all duration-300',
        gradient && 'bg-gradient-to-br from-primary/10 via-card to-card',
        className
      )}
    >
      {title && (
        <div className="flex items-center gap-3 mb-4">
          {Icon && <Icon className="w-6 h-6 text-primary" />}
          <h2 className="text-xl md:text-2xl font-bold text-foreground">{title}</h2>
        </div>
      )}
      {children}
    </motion.div>
  )
}