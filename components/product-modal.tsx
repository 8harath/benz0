"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from "lucide-react"

interface ProductModalProps {
  product: any
  onClose: () => void
  onAddToCart: (product: any, size: string, color: string) => void
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [showStory, setShowStory] = useState(false)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {/* Image Gallery */}
        <div className="relative aspect-square">
          <img
            src={product.images[currentImageIndex] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover rounded-t-2xl"
          />

          {/* Image Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h2 className="text-xl font-medium text-white mb-2">{product.name}</h2>
          <p className="text-white/60 text-sm mb-4">{product.category}</p>
          <p className="text-2xl font-bold text-white mb-6">₹{product.price}</p>

          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="text-white font-medium mb-3">Size</h3>
            <div className="flex gap-2">
              {product.sizes.map((size: string) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedSize === size ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <h3 className="text-white font-medium mb-3">Color</h3>
            <div className="flex gap-2">
              {product.colors.map((color: string) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                    selectedColor === color ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full py-3 rounded-full bg-white text-black font-medium text-sm hover:bg-white/90 transition-colors mb-4"
          >
            Add to Cart
          </button>

          {/* Learn More Section */}
          <div className="border-t border-white/10 pt-4">
            <button
              onClick={() => setShowStory(!showStory)}
              className="flex items-center justify-between w-full text-white hover:text-white/80 transition-colors"
            >
              <span className="font-medium">Learn More</span>
              {showStory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showStory && (
              <div className="mt-4 space-y-4 animate-in slide-in-from-top-2 duration-300">
                <div>
                  <h4 className="text-white font-medium mb-2">{product.story.title}</h4>
                  <p className="text-white/70 text-sm leading-relaxed">{product.story.content}</p>
                </div>

                <div>
                  <h4 className="text-white font-medium mb-2">Design Timeline</h4>
                  <div className="space-y-2">
                    {product.story.timeline.map((step: string, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-white/40" />
                        <span className="text-white/70 text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <p className="text-white/60 text-xs italic">— {product.story.designer}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
