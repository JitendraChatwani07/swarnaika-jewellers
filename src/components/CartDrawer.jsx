import React from 'react'
import { X } from 'lucide-react'

export default function CartDrawer({ open, onClose, items, removeFromCart }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div aria-hidden={!open} className={`fixed inset-0 z-50 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div aria-hidden={String(!open)} className={`absolute inset-0 bg-[#1d1114]/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label="Shopping cart" className={`absolute right-0 top-0 h-full w-full max-w-md bg-ivory transform transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-[#e5d3b0] px-5 py-4">
          <h3 className="font-serif text-2xl text-burgundy">Your Bag</h3>
          <button onClick={onClose} aria-label="close cart" className="p-2"><X /></button>
        </div>
        <div className="space-y-4 p-5">
          {items.length ? items.map(item => (
            <div key={item.id} className="flex gap-3 border-b border-[#efe1c7] pb-4">
              <img src={item.image} alt={item.name} className="h-20 w-20 object-cover" />
              <div className="flex-1">
                <div className="text-sm font-medium text-charcoal">{item.name}</div>
                <div className="mt-1 text-sm text-mutedbrown">Qty: {item.qty}</div>
                <div className="mt-1 text-sm text-wine">₹{item.price * item.qty}</div>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-xs text-mutedbrown">Remove</button>
            </div>
          )) : <div className="text-sm text-mutedbrown">Your bag is empty.</div>}
        </div>
        <div className="absolute inset-x-0 bottom-0 border-t border-[#e5d3b0] bg-ivory p-5">
          <div className="mb-3 flex items-center justify-between text-sm text-charcoal"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <button className="w-full bg-burgundy py-3 text-sm font-medium text-white">Proceed to Checkout</button>
        </div>
      </aside>
    </div>
  )
}
