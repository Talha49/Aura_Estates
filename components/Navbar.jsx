'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Collection', href: '#listings' },
    { name: 'Tech Features', href: '#features' },
  ]

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/40"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo and Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            {/* Inline SVG Logo */}
            <svg
              viewBox="0 0 512 512"
              className="w-full h-full transform group-hover:scale-105 transition-transform duration-300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="nav-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#E5C07B" />
                  <stop offset="30%" stop-color="#C5A059" />
                  <stop offset="50%" stop-color="#FDF5E6" />
                  <stop offset="70%" stop-color="#AA7C11" />
                  <stop offset="100%" stop-color="#8A641A" />
                </linearGradient>
              </defs>
              <circle cx="256" cy="256" r="220" stroke="url(#nav-gold-grad)" stroke-width="12" />
              <path
                d="M 150 400 L 256 120 L 362 400"
                stroke="url(#nav-gold-grad)"
                stroke-width="22"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M 195 400 L 256 220 L 317 400"
                stroke="url(#nav-gold-grad)"
                stroke-width="14"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-opacity="0.8"
              />
              <path
                d="M 190 300 L 322 300"
                stroke="url(#nav-gold-grad)"
                stroke-width="14"
                stroke-linecap="round"
              />
              <path
                d="M 256 160 L 270 178 L 256 196 L 242 178 Z"
                fill="url(#nav-gold-grad)"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-light tracking-[0.25em] text-foreground transition group-hover:text-primary leading-tight">
              AURA
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-muted-foreground -mt-0.5">
              Estates
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-light tracking-wide text-foreground/85 hover:text-primary transition duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="#listings"
            className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-light rounded-sm hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
          >
            Explore Portfolio
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span
              className={`w-full h-[1.5px] bg-foreground rounded transition-all duration-300 origin-left ${
                isOpen ? 'rotate-45 translate-y-[2px]' : ''
              }`}
            />
            <span
              className={`w-full h-[1.5px] bg-foreground rounded transition-all duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-full h-[1.5px] bg-foreground rounded transition-all duration-300 origin-left ${
                isOpen ? '-rotate-45 -translate-y-[2px]' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer (Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-background/95 border-b border-border/50"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-light tracking-wide text-foreground/90 hover:text-primary transition"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-[1px] bg-border/50 my-2" />
              <Link
                href="#listings"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 bg-primary text-primary-foreground text-center text-sm font-light rounded-sm hover:bg-opacity-90 transition"
              >
                Explore Portfolio
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
