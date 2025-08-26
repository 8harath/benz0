"use client"

import { ShoppingBag } from "lucide-react"

interface HeaderProps {
  cartCount?: number
  onCartClick?: () => void
}

export default function Header({ cartCount = 0, onCartClick }: HeaderProps) {
  return (
    <header className="relative z-20 flex items-center justify-between p-6">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          <span className="font-light">BEN</span>
          <span className="font-bold">ZO</span>
        </h1>
      </div>

      <nav className="flex items-center space-x-2">
        <a
          href="#"
          className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
        >
          Collections
        </a>
        <a
          href="#"
          className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
        >
          About
        </a>
        <a
          href="#"
          className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
        >
          Contact
        </a>
      </nav>

      <button
        onClick={onCartClick}
        className="relative flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
      >
        <ShoppingBag className="w-4 h-4 mr-2" />
        <span className="text-xs font-light">Cart</span>
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  )
}
