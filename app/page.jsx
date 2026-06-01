'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { properties, filterProperties } from '@/lib/properties'
import PropertyCard from '@/components/PropertyCard'
import FilterBar from '@/components/FilterBar'
import Navbar from '@/components/Navbar'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Home() {
  const [filters, setFilters] = useState({
    location: '',
    minPrice: null,
    maxPrice: null,
    bedrooms: null,
  })

  const filteredProperties = useMemo(() => {
    return filterProperties(filters)
  }, [filters])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      {/* Hero Section */}
      <motion.section
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop)',
            filter: 'brightness(0.5)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <motion.div
          className="relative z-10 text-center max-w-3xl px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-6xl md:text-7xl font-light mb-6 tracking-tight text-white"
            variants={itemVariants}
          >
            Aura Estates
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-200 mb-8 font-light"
            variants={itemVariants}
          >
            Immersive 3D showcases and AR tours for elite properties
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link
              href="#listings"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-sm hover:bg-opacity-90 transition duration-300 text-lg font-light"
            >
              Explore Properties
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-b border-border/40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Story / Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 font-semibold">
              The Aura Philosophy
            </span>
            <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight leading-tight">
              Redefining the Art of Elite Living
            </h2>
            <div className="space-y-6 text-gray-500 font-light text-lg leading-relaxed">
              <p>
                At Aura Estates, we believe that a luxury residence is not merely a place of shelter, but a canvas of architectural mastery and personal expression. We meticulously curate only the world's most distinguished properties, from clifftop oceanfront sanctuaries to hyper-modern metropolitan penthouses.
              </p>
              <p>
                What defines Aura is our union of exceptional physical assets with industry-leading digital interfaces. By incorporating immersive, real-time 3D walkthroughs and augmented reality (AR) visualizations, we allow elite buyers to experience scale, textures, and panoramic vistas with zero friction from anywhere in the world.
              </p>
              <p>
                Whether you are seeking your next private harbor villa or looking to showcase a high-end development with unparalleled presence, Aura Estates provides the digital-first canvas to bring your vision to life.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border/40">
              <div>
                <p className="text-3xl md:text-4xl font-light text-foreground mb-1">$45M+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-light">Portfolio</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-light text-foreground mb-1">8+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-light">Global Cities</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-light text-foreground mb-1">100%</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-light">Virtual Precision</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative h-[450px] md:h-[550px] w-full rounded-sm overflow-hidden border border-border/80 shadow-2xl"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop)',
              }}
            />
            {/* Subtle Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Listings Section */}
      <section id="listings" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light mb-4 tracking-tight">
            Curated Collection
          </h2>
          <p className="text-gray-500 text-lg mb-12 font-light">
            Discover world-class properties with immersive 3D tours
          </p>
        </motion.div>

        {/* Filter Bar */}
        <FilterBar filters={filters} setFilters={setFilters} />

        {/* Properties Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <motion.div key={property.id} variants={itemVariants}>
                <PropertyCard property={property} />
              </motion.div>
            ))
          ) : (
            <motion.div
              className="col-span-full text-center py-12"
              variants={itemVariants}
            >
              <p className="text-gray-500 text-lg">
                No properties found matching your criteria
              </p>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 md:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-light mb-4 tracking-tight">
              Next-Gen Property Experience
            </h2>
            <p className="text-gray-600 text-lg font-light">
              Technology meets luxury in every showcase
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                title: 'Immersive 3D Tours',
                description:
                  'Interactive room-by-room walkthroughs with full 360° views',
                icon: '🏠',
              },
              {
                title: 'AR Visualization',
                description:
                  'Place properties in real spaces using your mobile device',
                icon: '📱',
              },
              {
                title: 'Lightning Fast',
                description:
                  'Optimized for instant loading on all devices and networks',
                icon: '⚡',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-8 bg-background rounded-sm"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-light mb-3">{feature.title}</h3>
                <p className="text-gray-600 font-light">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-light text-lg">
            Immersive luxury property showcases for elite residences
          </p>
          <p className="text-sm mt-4 opacity-75 font-light">
            © 2026 Aura Estates. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
