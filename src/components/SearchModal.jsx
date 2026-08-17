import React, { useMemo, useState } from 'react'
import { X, Search } from 'lucide-react'
import products from '../data/products'

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter((product) => product.name.toLowerCase().includes(q) || product.category.toLowerCase().includes(q)).slice(0, 6)
  }, [query])

  function handleKeyDown(e){
    if(e.key === 'Escape') onClose()
  }

  if (!open) return null

  return (
    <div onKeyDown={handleKeyDown} tabIndex={-1} className="fixed inset-0 z-50 flex items-start justify-center bg-[#1d1114]/50 p-4 pt-20">
      <div className="w-full max-w-2xl bg-ivory p-5 shadow-xl">
        <div className="flex items-center gap-3 border-b border-[#e3d5b7] pb-3">
          <Search size={18} className="text-burgundy" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or categories"
            className="flex-1 bg-transparent text-base outline-none"
            autoFocus
          />
          <button onClick={onClose} aria-label="close search"><X /></button>
        </div>
        <div className="mt-4 space-y-3">
          {results.length ? results.map((product) => (
            <div key={product.id} className="flex items-center justify-between border-b border-[#efe3d0] pb-2">
              <div>
                <div className="font-medium text-charcoal">{product.name}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-mutedbrown">{product.category}</div>
              </div>
              <div className="text-sm text-wine">₹{product.price}</div>
            </div>
          )) : <div className="text-sm text-mutedbrown">No matching products yet.</div>}
        </div>
      </div>
    </div>
  )
}
