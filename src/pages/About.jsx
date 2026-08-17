import React from 'react'
import Header from '../components/Header'
import { useCart } from '../context/CartContext'

export default function About({ onOpenSearch, onOpenCart }) {
  const { items } = useCart()

  return (
    <div className="bg-ivory min-h-screen">
      <Header onOpenSearch={onOpenSearch} onOpenCart={onOpenCart} cartCount={items.reduce((sum, item) => sum + item.qty, 0)} />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop" alt="Swarnaika brand story" className="h-full w-full object-cover" />
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-burgundy">Our Story</p>
            <h1 className="mt-3 font-serif text-5xl text-charcoal">Jewellery for every chapter of your life.</h1>
            <p className="mt-5 text-base leading-8 text-mutedbrown">Swarnaika Jewels was created for women who love to dress beautifully, even in the everyday moments. We focus on premium-looking fashion jewellery that feels elevated, wearable and joyful, with a modern Indian sensibility.</p>
            <p className="mt-4 text-base leading-8 text-mutedbrown">Every collection combines thoughtful craftsmanship, warm tones and contemporary styling so you can move from workdays to weddings with confidence.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
