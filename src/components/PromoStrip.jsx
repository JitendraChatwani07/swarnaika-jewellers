import React from 'react'

export default function PromoStrip() {
  const items = ['NEW COLLECTION', 'EVERYDAY GLAM', 'PREMIUM FINISH', 'MADE FOR YOU']
  return (
    <div className="overflow-hidden border-y border-[#d5b98a] bg-[#f3eadb] text-burgundy">
      <div className="flex whitespace-nowrap gap-8 px-4 py-3 text-xs font-medium tracking-[0.25em] uppercase motion-safe:animate-[marquee_18s_linear_infinite]">
        {items.concat(items).map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </div>
  )
}
