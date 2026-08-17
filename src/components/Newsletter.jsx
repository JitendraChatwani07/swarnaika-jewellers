import React, { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="bg-[#5a1725] px-6 py-16 text-ivory">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-[#f8d89f]">A Little Sparkle In Your Inbox</p>
        <h2 className="mt-4 font-serif text-4xl text-[#f7f0e7]">A little sparkle in your inbox</h2>
        <p className="mt-4 text-sm text-[#f3e7d8]">Sign up for first access to new collections, special offers and styling inspiration.</p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 md:flex-row md:justify-center">
            <input
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email address"
              className="w-full max-w-md rounded-none border border-[#d5b98a] bg-transparent px-4 py-3 text-white placeholder:text-[#f0dfc6] outline-none"
            />
            <button type="submit" className="bg-[#c9a45c] px-6 py-3 font-medium text-[#2b1f22] hover:translate-y-[-1px] transition">
              JOIN SWARNAIKA
            </button>
          </form>
        ) : (
          <div className="mt-8 rounded border border-[#d5b98a] bg-white/5 px-4 py-3 text-sm text-[#ffe9bc]">
            You’re on the list — welcome to Swarnaika Jewels.
          </div>
        )}
        <p className="mt-4 text-xs text-[#e7d1ae]">By subscribing, you agree to receive updates from Swarnaika Jewels.</p>
      </div>
    </section>
  )
}
