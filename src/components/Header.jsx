import React from 'react'
import { Search, ShoppingBag, Heart, User, Menu } from 'lucide-react'
import AnnouncementBar from './AnnouncementBar'

export default function Header({ onOpenSearch, onOpenCart, cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-40 bg-ivory/90 backdrop-blur-sm shadow-sm">
      <AnnouncementBar />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-3 md:hidden">
          <button aria-label="menu" className="p-2"><Menu size={20} /></button>
        </div>
        <div className="font-serif text-2xl text-burgundy">Swarnaika Jewels</div>
        <ul className="hidden items-center gap-7 text-sm text-mutedbrown md:flex">
          <li>New Arrivals</li>
          <li>Best Sellers</li>
          <li>Earrings</li>
          <li>Necklaces</li>
          <li>Bracelets</li>
          <li>Rings</li>
          <li>Jewellery Sets</li>
        </ul>
        <div className="flex items-center gap-3 text-mutedbrown md:gap-4">
          <button aria-label="search" onClick={onOpenSearch} className="p-2"><Search size={18} /></button>
          <button aria-label="account" className="hidden p-2 md:inline-flex"><User size={18} /></button>
          <button aria-label="wishlist" className="p-2"><Heart size={18} /></button>
          <button aria-label="shopping bag" onClick={onOpenCart} className="relative p-2">
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-wine text-[10px] text-white">{cartCount}</span>}
          </button>
        </div>
      </nav>
    </header>
  )
}
