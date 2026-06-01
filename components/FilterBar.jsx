import { motion } from 'framer-motion'
import { useState } from 'react'

export default function FilterBar({ filters, setFilters }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleLocationChange = (e) => {
    setFilters({ ...filters, location: e.target.value })
  }

  const handlePriceChange = (type, value) => {
    setFilters({
      ...filters,
      [type]: value ? parseInt(value) * 1000000 : null,
    })
  }

  const handleBedroomChange = (bedrooms) => {
    setFilters({
      ...filters,
      bedrooms: bedrooms === 0 ? null : bedrooms,
    })
  }

  const resetFilters = () => {
    setFilters({
      location: '',
      minPrice: null,
      maxPrice: null,
      bedrooms: null,
    })
  }

  const hasActiveFilters =
    filters.location ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.bedrooms

  return (
    <motion.div
      className="bg-secondary rounded-sm p-6 border border-border"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        {/* Location Filter */}
        <div>
          <label className="block text-sm font-light mb-2 text-foreground">
            Location
          </label>
          <input
            type="text"
            placeholder="Search location..."
            value={filters.location}
            onChange={handleLocationChange}
            className="w-full px-4 py-2 bg-background border border-border rounded-sm text-foreground font-light focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Min Price Filter */}
        <div>
          <label className="block text-sm font-light mb-2 text-foreground">
            Min Price
          </label>
          <select
            value={filters.minPrice ? filters.minPrice / 1000000 : ''}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            className="w-full px-4 py-2 bg-background border border-border rounded-sm text-foreground font-light focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Any</option>
            <option value="2">$2M+</option>
            <option value="5">$5M+</option>
            <option value="10">$10M+</option>
            <option value="15">$15M+</option>
          </select>
        </div>

        {/* Max Price Filter */}
        <div>
          <label className="block text-sm font-light mb-2 text-foreground">
            Max Price
          </label>
          <select
            value={filters.maxPrice ? filters.maxPrice / 1000000 : ''}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            className="w-full px-4 py-2 bg-background border border-border rounded-sm text-foreground font-light focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Any</option>
            <option value="5">Up to $5M</option>
            <option value="10">Up to $10M</option>
            <option value="15">Up to $15M</option>
          </select>
        </div>

        {/* Bedrooms Filter */}
        <div>
          <label className="block text-sm font-light mb-2 text-foreground">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms || ''}
            onChange={(e) => handleBedroomChange(parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2 bg-background border border-border rounded-sm text-foreground font-light focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Any</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
            <option value="6">6+</option>
          </select>
        </div>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <motion.button
          onClick={resetFilters}
          className="text-sm text-primary hover:text-primary/80 font-light underline"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Reset Filters
        </motion.button>
      )}
    </motion.div>
  )
}
