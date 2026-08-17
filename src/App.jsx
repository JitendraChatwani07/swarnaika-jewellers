import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collections from './pages/Collections'
import ProductPage from './pages/ProductPage'
import About from './pages/About'
import { CartProvider, useCart } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import Toast from './components/Toast'
import SearchModal from './components/SearchModal'
import CartDrawer from './components/CartDrawer'

function AppShell() {
  const { items, removeFromCart } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  const showToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Home onOpenSearch={() => setSearchOpen(true)} onOpenCart={() => setCartOpen(true)} onToast={showToast} />} />
        <Route path="/collections" element={<Collections onOpenSearch={() => setSearchOpen(true)} onOpenCart={() => setCartOpen(true)} onToast={showToast} />} />
        <Route path="/collections/:slug" element={<Collections onOpenSearch={() => setSearchOpen(true)} onOpenCart={() => setCartOpen(true)} onToast={showToast} />} />
        <Route path="/product/:id" element={<ProductPage onOpenSearch={() => setSearchOpen(true)} onOpenCart={() => setCartOpen(true)} onToast={showToast} />} />
        <Route path="/about" element={<About onOpenSearch={() => setSearchOpen(true)} onOpenCart={() => setCartOpen(true)} />} />
      </Routes>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={items} removeFromCart={removeFromCart} />
      {toast && <Toast message={toast} />}
    </>
  )
}

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </WishlistProvider>
  )
}
