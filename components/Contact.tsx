'use client'

import BentoCard from './BentoCard'
import { Mail, MapPin, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'avinash@example.com',
    href: 'mailto:avinash@example.com'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'India',
    href: null
  },
  {
    icon: Calendar,
    label: 'Availability',
    value: 'Open to opportunities',
    href: null
  },
]

export default function Contact() {
  return (
    <BentoCard 
      icon={Mail} 
      title="Get in Touch" 
      className=""
    >
      <div className="space-y-4 mt-2">
        {contactInfo.map((info, index) => (
          <motion.div
            key={info.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            <div className="p-2 rounded-lg bg-primary/10">
              <info.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">{info.label}</p>
              {info.href ? (
                <a
                  href={info.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-foreground font-medium">{info.value}</p>
              )}
            </div>
          </motion.div>
        ))}
        
        <motion.a
          href="mailto:avinash@example.com"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="block w-full mt-6 px-4 py-3 bg-primary text-primary-foreground rounded-lg text-center font-semibold hover:bg-primary/90 transition-colors"
        >
          Send Message
        </motion.a>
      </div>
    </BentoCard>
  )
}