import React, { createContext, useContext, useState } from 'react'

const WishlistContext = createContext()

export function WishlistProvider({children}){
  const [ids, setIds] = useState(new Set())

  function toggle(id){
    setIds(prev => {
      const next = new Set([...prev])
      if(next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <WishlistContext.Provider value={{ids, toggle}}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist(){
  return useContext(WishlistContext)
}
