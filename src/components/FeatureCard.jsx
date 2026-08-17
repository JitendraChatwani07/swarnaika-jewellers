import React from 'react'
import { motion } from 'framer-motion'

export default function FeatureCard({ icon: Icon, title, text }) {
  return (
    <motion.div whileHover={{ y: -5 }} className="border border-beige bg-white p-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d5b98a] bg-[#f8f3ea] text-burgundy">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 font-serif text-2xl text-burgundy">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-mutedbrown">{text}</p>
    </motion.div>
  )
}
