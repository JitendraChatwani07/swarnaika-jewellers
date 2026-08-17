import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="relative hero-bg overflow-hidden">
      <div className="absolute inset-0">
        <img loading="lazy" src="https://images.unsplash.com/photo-1520975919340-9d2fb7f7d3b5?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&s=0f8a9c6d2b1a" alt="Jewellery lifestyle" className="w-full h-[60vh] object-cover opacity-90 lazy" onLoad={(e)=>e.currentTarget.classList.add('loaded')} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cream opacity-80" />
      </div>
      <div className="relative max-w-6xl mx-auto px-6 py-24">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
          <div className="text-sm text-mutedbrown tracking-widest">SWARNAIKA JEWELS</div>
          <h1 className="font-serif text-4xl md:text-6xl text-burgundy mt-4">Elegance That Belongs To You.</h1>
          <p className="mt-4 text-mutedbrown max-w-xl">Discover beautifully crafted artificial jewellery designed to add a little more sparkle to every day.</p>
          <div className="mt-6 flex gap-4">
            <button className="bg-burgundy text-ivory px-4 py-2 rounded">SHOP COLLECTION</button>
            <button className="border border-mutedbrown text-mutedbrown px-4 py-2 rounded">EXPLORE BESTSELLERS</button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
