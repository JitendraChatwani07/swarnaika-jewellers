import React from 'react'
import ProductCard from './ProductCard'

export default function ProductGrid({ items, onAddToBag }) {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} onAddToBag={onAddToBag} />
      ))}
    </div>
  )
}
