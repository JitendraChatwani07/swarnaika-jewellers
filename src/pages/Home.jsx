import React from 'react'
import { motion } from 'framer-motion'
import { Gem, Sparkles, ShieldCheck, ShoppingBag, Gift, Star } from 'lucide-react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ProductGrid from '../components/ProductGrid'
import PromoStrip from '../components/PromoStrip'
import CategoryCard from '../components/CategoryCard'
import FeatureCard from '../components/FeatureCard'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'
import Testimonials from '../components/Testimonials'
import categories from '../data/categories'
import products from '../data/products'
import { useCart } from '../context/CartContext'

const featureData = [
  { icon: Sparkles, title: 'Premium Finish', text: 'Beautiful finishes designed to elevate your everyday style.' },
  { icon: Gem, title: 'Affordable Luxury', text: 'Statement-worthy jewellery without the fine-jewellery price tag.' },
  { icon: Gift, title: 'Style For Every Occasion', text: 'From everyday minimalism to festive statement pieces.' },
  { icon: ShieldCheck, title: 'Easy Shopping', text: 'Simple ordering, secure packaging and a smooth shopping experience.' }
]

export default function Home({ onOpenSearch, onOpenCart, onToast }) {
  const { items } = useCart()
  const newArrivals = products.slice(0, 8)
  const bestsellers = products.slice(4, 10)

  const handleAddToBag = (name) => {
    if (onToast) onToast(`${name} added to your bag.`)
  }

  return (
    <div className="bg-ivory text-charcoal">
      <Header onOpenSearch={onOpenSearch} onOpenCart={onOpenCart} cartCount={items.reduce((sum, item) => sum + item.qty, 0)} />
      <main>
        <Hero />
        <PromoStrip />

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-burgundy">Shop By Category</p>
              <h2 className="mt-2 font-serif text-4xl text-charcoal">Curated for every mood</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => <CategoryCard key={category.name} category={category} />)}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-8">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.25em] text-burgundy">New Arrivals</p>
            <h2 className="mt-2 font-serif text-4xl text-charcoal">Fresh designs for your next favourite look.</h2>
          </div>
          <ProductGrid items={newArrivals} onAddToBag={handleAddToBag} />
        </section>

        <section className="bg-[#f8f3ea] py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
            <div className="overflow-hidden">
              <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop" alt="Festive jewellery styling" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center border border-[#d9caa8] bg-white p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-burgundy">The Festive Edit</p>
              <h2 className="mt-4 font-serif text-5xl text-burgundy">Made for celebrations.</h2>
              <p className="mt-5 text-base leading-8 text-mutedbrown">Designed for celebrations, dinners, weddings and every beautiful occasion in between.</p>
              <button className="mt-8 w-fit border border-burgundy bg-burgundy px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">Shop Festive Collection</button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.25em] text-burgundy">Loved By Her</p>
            <h2 className="mt-2 font-serif text-4xl text-charcoal">Our most-loved pieces, chosen to shine with every style.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {bestsellers.map((product) => (
              <div key={product.id} className="border border-[#eadfc4] bg-white p-3">
                <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-mutedbrown">{product.category}</div>
                    <div className="mt-2 font-medium text-charcoal">{product.name}</div>
                  </div>
                  <span className="rounded-full bg-[#f3e7c6] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy">Bestseller</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-8 bg-[#fffaf4] p-6 md:grid-cols-2 md:p-10">
            <div>
              <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1200&auto=format&fit=crop" alt="Woman wearing jewellery" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-sm uppercase tracking-[0.25em] text-burgundy">The Swarnaika Story</p>
              <h2 className="mt-3 font-serif text-4xl text-burgundy">More than jewellery — a daily ritual of elegance.</h2>
              <p className="mt-5 text-base leading-8 text-mutedbrown">Swarnaika Jewels was created with a simple belief — beautiful jewellery should be a part of everyday life, not something saved only for special occasions. From delicate everyday pieces to statement styles made for celebrations, every collection is thoughtfully selected to help you express your own kind of elegance.</p>
              <button className="mt-8 w-fit border border-burgundy px-5 py-3 text-sm uppercase tracking-[0.2em] text-burgundy">Our Story</button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-8">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-burgundy">Why Swarnaika Jewels</p>
            <h2 className="mt-2 font-serif text-4xl text-charcoal">Designed for everyday glamour</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featureData.map((item) => <FeatureCard key={item.title} icon={item.icon} title={item.title} text={item.text} />)}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-burgundy">Jewellery For Every Moment</p>
            <h2 className="mt-2 font-serif text-4xl text-charcoal">Style for the moments that matter</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { title: 'Everyday', image: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?q=80&w=800&auto=format&fit=crop', copy: 'Minimal pieces for work and casual looks.' },
              { title: 'Date Night', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop', copy: 'Elegant pieces for evenings that deserve a little sparkle.' },
              { title: 'Festive', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop', copy: 'Statement jewellery for celebrations.' },
              { title: 'Wedding Guest', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop', copy: 'Sophisticated pieces for your next wedding look.' }
            ].map((item) => (
              <div key={item.title} className="group overflow-hidden border border-[#e8dcb9] bg-white">
                <img src={item.image} alt={item.title} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-5">
                  <h3 className="font-serif text-3xl text-burgundy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-mutedbrown">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#fffaf3] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center">
              <p className="text-sm uppercase tracking-[0.25em] text-burgundy">Styled By You</p>
              <h2 className="mt-2 font-serif text-4xl text-charcoal">Because jewellery looks even better when it’s part of your story.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop'
              ].map((image, index) => (
                <div key={index} className="group relative overflow-hidden border border-[#e7dfcf]">
                  <img src={image} alt="Styled jewellery" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2d1e22]/65 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/80 p-2 text-[#3b2d2f]">◎</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
