import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import products from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductPage({ onOpenSearch, onOpenCart, onToast }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id)) || products[0]
  const { items, addToCart } = useCart()

  function handleAdd() {
    addToCart(product)
    onToast(`${product.name} added to your bag.`)
  }

  return (
    <div className="bg-ivory min-h-screen">
      <Header onOpenSearch={onOpenSearch} onOpenCart={onOpenCart} cartCount={items.reduce((sum, item) => sum + item.qty, 0)} />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 text-sm uppercase tracking-[0.25em] text-burgundy"><Link to="/">Home</Link> / {product.category}</div>
        <div className="grid gap-10 md:grid-cols-2">
          <img src={product.image} alt={product.name} className="h-[600px] w-full object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-mutedbrown">{product.category}</p>
            <h1 className="mt-3 font-serif text-5xl text-burgundy">{product.name}</h1>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-[#c9a45c]">★★★★★</span>
              <span className="text-sm text-mutedbrown">{product.rating} / 5 • {product.reviews} reviews</span>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-semibold text-charcoal">₹{product.price}</span>
              <span className="text-lg text-mutedbrown line-through">₹{product.originalPrice}</span>
              <span className="text-sm text-burgundy">{product.discount}% off</span>
            </div>
            <p className="mt-6 max-w-xl text-base leading-8 text-mutedbrown">A refined statement piece crafted to add graceful shine to festive looks, evenings out and everyday styling.</p>
            <div className="mt-8 flex gap-4">
              <button onClick={handleAdd} className="bg-burgundy px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">Add to Bag</button>
              <button className="border border-burgundy px-6 py-3 text-sm uppercase tracking-[0.18em] text-burgundy">Buy Now</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
