import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Priya S.',
    review: 'Absolutely beautiful! The earrings looked even better in person. Perfect for my festive outfit.',
    rating: 5
  },
  {
    name: 'Ananya M.',
    review: 'The quality and finish are amazing for the price. Already planning my next order.',
    rating: 5
  },
  {
    name: 'Riya M.',
    review: 'Beautiful packaging and gorgeous jewellery. It made the perfect birthday gift.',
    rating: 5
  }
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setActive((prev) => (prev + 1) % testimonials.length), 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="bg-[#f8f3ea] px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-[#7a2435]">Loved By Our Customers</p>
        <h2 className="mt-4 font-serif text-4xl text-burgundy">Loved by our customers</h2>
        <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-10 rounded-none border border-[#d8c7a8] bg-white p-8 shadow-sm">
          <div className="flex justify-center text-[#c9a45c] text-xl">{'★'.repeat(testimonials[active].rating)}</div>
          <p className="mt-5 text-lg leading-8 text-[#433a39]">“{testimonials[active].review}”</p>
          <p className="mt-6 text-sm uppercase tracking-[0.2em] text-burgundy">— {testimonials[active].name}</p>
        </motion.div>
      </div>
    </section>
  )
}
