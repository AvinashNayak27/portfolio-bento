'use client'

import { motion } from 'framer-motion'
import { Github, Twitter, Globe, Mail } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/AvinashNayak27', label: 'GitHub' },
    { icon: Twitter, href: 'https://twitter.com/Avinashnayak27', label: 'Twitter' },
    { icon: Globe, href: 'https://bento.me/avinashnayak', label: 'Website' },
    { icon: Mail, href: 'mailto:avinash@example.com', label: 'Email' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        className="inline-block mb-6"
      >
        <Image
          src="https://avatars.githubusercontent.com/u/92907147?v=4"
          alt="Avinash Nayak"
          width={120}
          height={120}
          className="rounded-full border-4 border-primary shadow-lg"
        />
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent"
      >
        Avinash Nayak
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xl md:text-2xl text-muted-foreground mb-6"
      >
        Full-stack Developer with Web3 Expertise
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex justify-center gap-4"
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-all"
            aria-label={link.label}
          >
            <link.icon className="w-5 h-5" />
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  )
}