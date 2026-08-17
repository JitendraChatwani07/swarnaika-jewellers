import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ProductGrid from '../components/ProductGrid'
import products from '../data/products'
import { useCart } from '../context/CartContext'

export default function Collections({ onOpenSearch, onOpenCart, onToast }) {
  const { items } = useCart()
  const [filtersOpen, setFiltersOpen] = React.useState(false)
  const [category, setCategory] = React.useState('All')
  const [sort, setSort] = React.useState('popular')

  const categories = ['All', 'Earrings', 'Necklaces', 'Bracelets', 'Rings', 'Jewellery Sets']

  const filtered = products.filter(p => category === 'All' ? true : p.category === category)
  const sorted = filtered.sort((a,b) => {
    if(sort === 'price-asc') return a.price - b.price
    if(sort === 'price-desc') return b.price - a.price
    if(sort === 'newest') return b.id - a.id
    return b.reviews - a.reviews
  })

  return (
    <div className="bg-ivory min-h-screen">
      <Header onOpenSearch={onOpenSearch} onOpenCart={onOpenCart} cartCount={items.reduce((sum, item) => sum + item.qty, 0)} />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 text-sm uppercase tracking-[0.25em] text-burgundy">Home / Collections</div>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-4xl text-charcoal">All Collections</h1>
            <p className="mt-2 max-w-2xl text-mutedbrown">Discover statement jewellery crafted for everyday elegance and festive moments.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 md:flex">
              <label className="text-sm text-mutedbrown">Sort</label>
              <select value={sort} onChange={(e)=>setSort(e.target.value)} className="rounded-none border border-[#e2d6b6] px-3 py-2">
                <option value="popular">Popular</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <button onClick={()=>setFiltersOpen(true)} className="rounded-none border border-[#e2d6b6] px-3 py-2 md:hidden">Filters</button>
          </div>
        </div>

        <div className="md:flex md:gap-6">
          <aside className="hidden w-60 shrink-0 md:block">
            <div className="space-y-4">
              <div className="text-sm text-mutedbrown">Category</div>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button key={cat} onClick={()=>setCategory(cat)} className={`block w-full text-left px-3 py-2 ${category===cat? 'bg-wine/10 text-burgundy':'text-mutedbrown'}`}>{cat}</button>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-6"><ProductGrid items={sorted} onAddToBag={(name)=> onToast && onToast(`${name} added to your bag.`)} /></div>
          </div>
        </div>

        {/* Mobile filters drawer */}
        {filtersOpen && (
          <div className="fixed inset-0 z-50 flex items-end md:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={()=>setFiltersOpen(false)} />
            <div className="relative w-full max-w-xl rounded-t-md bg-white p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-medium">Filters</h3>
                <button onClick={()=>setFiltersOpen(false)}>Close</button>
              </div>
              <div>
                <div className="mb-2 text-sm text-mutedbrown">Category</div>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button key={cat} onClick={()=>setCategory(cat)} className={`rounded-none border px-3 py-2 ${category===cat? 'bg-burgundy text-white':'text-mutedbrown'}`}>{cat}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
