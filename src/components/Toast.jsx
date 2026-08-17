import React from 'react'

export default function Toast({ message }) {
  return (
    <div className="fixed bottom-5 right-5 z-[60] rounded border border-[#e4d5b5] bg-white px-4 py-3 text-sm text-burgundy shadow-lg">
      {message}
    </div>
  )
}
