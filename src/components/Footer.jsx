import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-[#271b1d] text-[#f5eee5]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <div className="font-serif text-3xl text-[#f9d77d]">Swarnaika Jewels</div>
          <p className="mt-4 max-w-xs text-sm text-[#dfd4c8]">Premium fashion jewellery for everyday elegance and celebrations.</p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-[#f9d77d]">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#f0e6dc]">
            <li>New Arrivals</li>
            <li>Best Sellers</li>
            <li>Earrings</li>
            <li>Necklaces</li>
            <li>Bracelets</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-[#f9d77d]">Help</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#f0e6dc]">
            <li>Contact Us</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQs</li>
            <li>Track Order</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-[#f9d77d]">Follow Us</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#f0e6dc]">
            <li>Instagram</li>
            <li>Facebook</li>
            <li>Pinterest</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 text-sm text-[#e0d5cb] md:flex-row md:items-center md:justify-between">
          <span>© 2026 Swarnaika Jewels. All Rights Reserved.</span>
          <span>Secure Payments • Easy Returns • Premium Packaging</span>
        </div>
      </div>
    </footer>
  )
}
