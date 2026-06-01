'use client'

import { useState, Suspense } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { properties, getPropertyById } from '@/lib/properties'
import PropertyViewer3D from '@/components/PropertyViewer3D'
import ARViewer from '@/components/ARViewer'
import PropertyImageGallery from '@/components/PropertyImageGallery'

export default function PropertyDetailPage() {
  const params = useParams()
  const property = getPropertyById(params.id)
  const [activeTab, setActiveTab] = useState('gallery')

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light mb-4">Property Not Found</h1>
          <Link
            href="/"
            className="text-primary hover:underline font-light"
          >
            Return to Listings
          </Link>
        </div>
      </div>
    )
  }

  const formatPrice = (price) => {
    return `$${(price / 1000000).toFixed(1)}M`
  }

  const whatsappLink = `https://wa.me/${property.whatsappNumber.replace(
    /[+\s-]/g,
    ''
  )}?text=Hi! I'm interested in ${encodeURIComponent(property.name)}`

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header Navigation */}
      <motion.header
        className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 group transition"
          >
            <span className="text-xl font-light group-hover:text-primary transition-colors duration-300">
              ←
            </span>
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Inline SVG Logo */}
              <svg
                viewBox="0 0 512 512"
                className="w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="detail-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#E5C07B" />
                    <stop offset="30%" stop-color="#C5A059" />
                    <stop offset="50%" stop-color="#FDF5E6" />
                    <stop offset="70%" stop-color="#AA7C11" />
                    <stop offset="100%" stop-color="#8A641A" />
                  </linearGradient>
                </defs>
                <circle cx="256" cy="256" r="220" stroke="url(#detail-gold-grad)" stroke-width="12" />
                <path
                  d="M 150 400 L 256 120 L 362 400"
                  stroke="url(#detail-gold-grad)"
                  stroke-width="22"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M 195 400 L 256 220 L 317 400"
                  stroke="url(#detail-gold-grad)"
                  stroke-width="14"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-opacity="0.8"
                />
                <path
                  d="M 190 300 L 322 300"
                  stroke="url(#detail-gold-grad)"
                  stroke-width="14"
                  stroke-linecap="round"
                />
                <path
                  d="M 256 160 L 270 178 L 256 196 L 242 178 Z"
                  fill="url(#detail-gold-grad)"
                />
              </svg>
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="text-sm font-light tracking-[0.25em] text-foreground leading-tight group-hover:text-primary transition-colors">
                AURA
              </span>
              <span className="text-[7px] uppercase tracking-[0.4em] text-muted-foreground -mt-0.5">
                Estates
              </span>
            </div>
          </Link>
          <h1 className="text-lg font-light hidden md:block tracking-wide">
            {property.name}
          </h1>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-sm hover:bg-opacity-90 transition font-light text-sm"
          >
            Contact Agent
          </a>
        </div>
      </motion.header>

      {/* Hero Section with Tabs */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 border-b border-border pb-4">
            {[
              { id: 'gallery', label: 'Gallery' },
              { id: '3d', label: '3D Tour' },
              { id: 'ar', label: 'AR View' },
              { id: 'video', label: 'Video Tour' },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-light transition ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-600 hover:text-foreground'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Content Area */}
          <motion.div
            className="w-full h-96 md:h-[600px] bg-secondary rounded-sm overflow-hidden mb-12"
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'gallery' && (
              <PropertyImageGallery images={property.images} />
            )}
            {activeTab === '3d' && (
              <Suspense fallback={<div className="w-full h-full bg-gradient-to-br from-background to-secondary flex items-center justify-center">
                <p className="font-light text-gray-600">Loading 3D viewer...</p>
              </div>}>
                <PropertyViewer3D property={property} />
              </Suspense>
            )}
            {activeTab === 'ar' && <ARViewer property={property} />}
            {activeTab === 'video' && (
              <iframe
                className="w-full h-full"
                src={property.videoUrl}
                title={`${property.name} Video Tour`}
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Property Details Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Info */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-light mb-4">{property.name}</h2>
            <p className="text-xl text-gray-600 mb-8 font-light">
              {property.location}
            </p>

            {/* Price and Key Stats */}
            <div className="mb-12 pb-12 border-b border-border">
              <p className="text-5xl font-light text-primary mb-8">
                {formatPrice(property.price)}
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="text-4xl font-light text-foreground">
                    {property.bedrooms}
                  </p>
                  <p className="text-gray-600 font-light">Bedrooms</p>
                </div>
                <div>
                  <p className="text-4xl font-light text-foreground">
                    {property.bathrooms}
                  </p>
                  <p className="text-gray-600 font-light">Bathrooms</p>
                </div>
                <div>
                  <p className="text-4xl font-light text-foreground">
                    {property.area.toLocaleString()}
                  </p>
                  <p className="text-gray-600 font-light">Sqft</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12">
              <h3 className="text-2xl font-light mb-4">About This Property</h3>
              <p className="text-gray-600 font-light leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-2xl font-light mb-6">Key Features</h3>
              <div className="grid grid-cols-2 gap-4">
                {property.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center gap-3 p-4 bg-secondary rounded-sm border border-border"
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-primary text-2xl">✓</span>
                    <span className="font-light">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Card */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="sticky top-24 p-8 bg-secondary rounded-sm border border-border">
              <h3 className="text-2xl font-light mb-2">Ready to Explore?</h3>
              <p className="text-gray-600 font-light mb-8">
                Contact our luxury real estate specialists
              </p>

              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 bg-primary text-primary-foreground text-center rounded-sm hover:bg-opacity-90 transition font-light mb-4 text-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Chat on WhatsApp
              </motion.a>

              <motion.button
                className="w-full py-3 bg-secondary text-foreground border border-border rounded-sm hover:bg-opacity-80 transition font-light"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule Tour
              </motion.button>

              {/* Quick Info */}
              <div className="mt-8 pt-8 border-t border-border space-y-4">
                <div>
                  <p className="text-sm text-gray-600 font-light">
                    Annual Taxes
                  </p>
                  <p className="text-xl font-light text-foreground">
                    ~${(property.price * 0.012 / 1000000).toFixed(1)}M
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-light">
                    Price per Sqft
                  </p>
                  <p className="text-xl font-light text-foreground">
                    ${(property.price / property.area).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Similar Properties */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl font-light mb-4">Similar Properties</h2>
          <p className="text-gray-600 font-light text-lg">
            Explore other luxury listings in our collection
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties
            .filter(
              (p) =>
                p.id !== property.id &&
                Math.abs(p.price - property.price) < property.price * 0.5
            )
            .slice(0, 3)
            .map((similarProperty) => (
              <motion.div
                key={similarProperty.id}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/property/${similarProperty.id}`}>
                  <div className="cursor-pointer group">
                    <div className="relative w-full h-64 overflow-hidden rounded-sm mb-4">
                      <img
                        src={similarProperty.image}
                        alt={similarProperty.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-xl font-light mb-2 group-hover:text-primary transition">
                      {similarProperty.name}
                    </h3>
                    <p className="text-gray-600 font-light text-sm mb-3">
                      {similarProperty.location}
                    </p>
                    <p className="text-2xl font-light text-primary">
                      {formatPrice(similarProperty.price)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4 mt-20">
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
