import React from 'react'
import { motion } from 'framer-motion'

export default function CategoryCard({ category }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="group relative overflow-hidden rounded-md border border-beige bg-white h-80">
      <img loading="lazy" src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 lazy" onLoad={(e)=>e.currentTarget.classList.add('loaded')} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#24171a]/70 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-3xl">{category.name}</h3>
          <span className="text-lg">→</span>
        </div>
        <p className="mt-2 text-sm text-white/80">{category.description}</p>
      </div>
    </motion.div>
  )
}
