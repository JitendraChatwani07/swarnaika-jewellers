import React from 'react'
import { Heart } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, onAddToBag }) {
  const { ids, toggle } = useWishlist()
  const { addToCart } = useCart()
  const wished = ids.has(product.id)

  function handleAdd() {
    addToCart(product)
    if (onAddToBag) onAddToBag(product.name)
  }

  return (
    <div className="border border-[#eadfc4] bg-ivory p-3 shadow-[0_8px_20px_rgba(0,0,0,0.03)] transition hover:-translate-y-1">
      <div className="relative h-60 overflow-hidden">
        <img loading="lazy" src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 hover:scale-105 lazy" onLoad={(e)=>e.currentTarget.classList.add('loaded')} />
        {product.badge && (
          <span className="absolute left-3 top-3 bg-[#f2d692] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">{product.badge}</span>
        )}
        <button onClick={() => toggle(product.id)} aria-label="wishlist" className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow-sm">
          <Heart size={16} className={wished ? 'fill-current text-wine' : 'text-mutedbrown'} />
        </button>
      </div>
      <div className="mt-3">
        <div className="text-xs uppercase tracking-[0.2em] text-mutedbrown">{product.category}</div>
        <div className="mt-2 font-medium text-charcoal">{product.name}</div>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-semibold text-wine">₹{product.price}</span>
          {product.originalPrice && <span className="text-sm text-mutedbrown line-through">₹{product.originalPrice}</span>}
        </div>
        <div className="mt-3 text-xs text-burgundy">{product.discount}% Off</div>
        <button onClick={handleAdd} className="mt-4 w-full bg-burgundy py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5">Add to Bag</button>
      </div>
    </div>
  )
}
