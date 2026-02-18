'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface BentoCardProps {
  children: React.ReactNode
  className?: string
  title?: string
  icon?: React.ReactNode
  gradient?: boolean
}

export default function BentoCard({
  children,
  className,
  title,
  icon,
  gradient = false,
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        'bento-card group cursor-default',
        gradient && 'bg-gradient-to-br from-primary/10 to-accent/10',
        className
      )}
    >
      {(title || icon) && (
        <div className="flex items-center gap-3 mb-4">
          {icon && (
            <div className="text-primary group-hover:scale-110 transition-transform">
              {icon}
            </div>
          )}
          {title && (
            <h3 className="text-xl font-semibold text-card-foreground">
              {title}
            </h3>
          )}
        </div>
      )}
      <div className="text-card-foreground">{children}</div>
    </motion.div>
  )
}
