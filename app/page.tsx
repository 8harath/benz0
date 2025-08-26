"use client"

import { useState } from "react"
import Header from "@/components/header"
import ProductGrid from "@/components/product-grid"
import CartModal from "@/components/cart-modal"
import CheckoutModal from "@/components/checkout-modal"
import ShaderBackground from "@/components/shader-background"

interface CartItem {
  id: number
  name: string
  price: number
  size: string
  color: string
  quantity: number
  image: string
}

export default function BenzoTshirtShowcase() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)

  const addToCart = (product: any, size: string, color: string) => {
    const existingItemIndex = cartItems.findIndex(
      (item) => item.id === product.id && item.size === size && item.color === color,
    )

    if (existingItemIndex >= 0) {
      const updatedItems = [...cartItems]
      updatedItems[existingItemIndex].quantity += 1
      setCartItems(updatedItems)
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        size,
        color,
        quantity: 1,
        image: product.images[0],
      }
      setCartItems([...cartItems, newItem])
    }
  }

  const updateQuantity = (id: number, size: string, color: string, quantity: number) => {
    if (quantity === 0) {
      removeItem(id, size, color)
      return
    }

    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.size === size && item.color === color ? { ...item, quantity } : item,
      ),
    )
  }

  const removeItem = (id: number, size: string, color: string) => {
    setCartItems((items) => items.filter((item) => !(item.id === id && item.size === size && item.color === color)))
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const handleCheckout = () => {
    setShowCart(false)
    setShowCheckout(true)
  }

  const handleOrderComplete = () => {
    setCartItems([])
    setShowCheckout(false)
  }

  return (
    <ShaderBackground>
      <Header cartCount={getTotalItems()} onCartClick={() => setShowCart(true)} />

      <div className="absolute top-32 left-8 z-20 max-w-lg">
        <div className="text-left mb-8">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm mb-4 relative">
            <div className="absolute top-0 left-1 right-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full" />
            <span className="text-white/90 text-xs font-light relative z-10">✨ Premium T-Shirt Collection</span>
          </div>

          <h1 className="text-4xl md:text-5xl tracking-tight font-light text-white mb-4">
            <span className="font-medium italic instrument">Stories</span> You
            <br />
            <span className="font-light tracking-tight text-white">Can Wear</span>
          </h1>

          <p className="text-xs font-light text-white/70 mb-4 leading-relaxed">
            Each design carries a narrative. From street culture to minimalist aesthetics, discover T-shirts that speak
            your language and tell your story.
          </p>
        </div>
      </div>

      <div className="pt-80">
        <ProductGrid onAddToCart={addToCart} />
      </div>

      <CartModal
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        items={cartItems}
        onOrderComplete={handleOrderComplete}
      />
    </ShaderBackground>
  )
}
