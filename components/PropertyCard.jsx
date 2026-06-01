import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function PropertyCard({ property }) {
  const formatPrice = (price) => {
    return `$${(price / 1000000).toFixed(1)}M`
  }

  return (
    <Link href={`/property/${property.id}`}>
      <motion.div
        className="group cursor-pointer"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {/* Image Container */}
        <div className="relative w-full h-80 overflow-hidden rounded-sm mb-6">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* View in 3D Badge */}
          <motion.div
            className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-sm text-sm font-light"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            View in 3D
          </motion.div>
        </div>

        {/* Content */}
        <div>
          <h3 className="text-2xl font-light mb-2 group-hover:text-primary transition-colors">
            {property.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 font-light">
            {property.location}
          </p>

          {/* Price */}
          <div className="mb-4">
            <p className="text-3xl font-light text-primary">
              {formatPrice(property.price)}
            </p>
          </div>

          {/* Features */}
          <div className="flex gap-4 mb-6 text-sm text-gray-600 font-light">
            <span>{property.bedrooms} Beds</span>
            <span>•</span>
            <span>{property.bathrooms} Baths</span>
            <span>•</span>
            <span>{property.area.toLocaleString()} sqft</span>
          </div>

          {/* CTA */}
          <motion.button
            className="w-full py-3 bg-secondary text-foreground rounded-sm hover:bg-opacity-80 transition duration-300 font-light border border-border"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Property
          </motion.button>
        </div>
      </motion.div>
    </Link>
  )
}
