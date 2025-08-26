"use client"

import { useState } from "react"
import ProductModal from "./product-modal"

// Mock T-shirt data based on SRS requirements
const tshirts = [
  {
    id: 1,
    name: "Urban Rebellion",
    price: 1299,
    category: "Street Culture",
    colors: ["black", "white", "gray"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/black-t-shirt-front-view-urban-design.png",
      "/black-t-shirt-back-view-urban-design.png",
      "/black-t-shirt-left-side-view.png",
      "/black-t-shirt-right-side-view.png",
      "/black-t-shirt-fabric-detail-close-up.png",
    ],
    story: {
      title: "Born from the Streets",
      content:
        "This design captures the raw energy of urban culture, where creativity meets rebellion. Each line tells a story of breaking boundaries and expressing authentic self.",
      designer: "Alex Chen",
      timeline: ["Concept: Street Art Inspiration", "Design: Bold Typography", "Refinement: Cultural Elements"],
    },
  },
  {
    id: 2,
    name: "Minimal Essence",
    price: 999,
    category: "Minimalist",
    colors: ["white", "black", "beige"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/white-minimalist-t-shirt-clean-design.png",
      "/placeholder-hyfgb.png",
      "/placeholder-cjk8v.png",
      "/placeholder-69p1n.png",
      "/placeholder-1t0qf.png",
    ],
    story: {
      title: "Less is Everything",
      content:
        "In a world of noise, this design speaks through silence. Clean lines and thoughtful spacing create a canvas for your personality to shine.",
      designer: "Maria Santos",
      timeline: ["Philosophy: Minimalism", "Execution: Clean Lines", "Perfection: Subtle Details"],
    },
  },
  {
    id: 3,
    name: "Statement Bold",
    price: 1499,
    category: "Statement Pieces",
    colors: ["black", "red", "navy"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/placeholder-ubikk.png",
      "/placeholder-li71z.png",
      "/placeholder-1bhgk.png",
      "/placeholder-bbsiv.png",
      "/placeholder-c9n0w.png",
    ],
    story: {
      title: "Make Your Mark",
      content:
        "For those who refuse to blend in. This piece commands attention and starts conversations, designed for the bold and the brave.",
      designer: "Jordan Kim",
      timeline: ["Inspiration: Bold Voices", "Creation: Powerful Graphics", "Impact: Statement Made"],
    },
  },
  {
    id: 4,
    name: "Heritage Roots",
    price: 1399,
    category: "Cultural Heritage",
    colors: ["earth", "forest", "burgundy"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    story: {
      title: "Honoring Tradition",
      content:
        "Celebrating the rich tapestry of cultural heritage through contemporary design. Each element pays homage to timeless traditions while embracing modern aesthetics.",
      designer: "Priya Sharma",
      timeline: ["Research: Cultural Elements", "Design: Modern Interpretation", "Respect: Traditional Values"],
    },
  },
  {
    id: 5,
    name: "Collab Vision",
    price: 1799,
    category: "Designer Collaborations",
    colors: ["black", "white", "purple"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    story: {
      title: "Creative Fusion",
      content:
        "When two creative minds collide, magic happens. This collaboration brings together street art and high fashion in an unprecedented fusion of styles.",
      designer: "Studio Collective",
      timeline: ["Partnership: Creative Minds", "Fusion: Artistic Styles", "Innovation: New Aesthetic"],
    },
  },
  {
    id: 6,
    name: "Limited Drop",
    price: 2199,
    category: "Limited Editions",
    colors: ["gold", "black", "silver"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    story: {
      title: "Exclusive Rarity",
      content:
        "Only 100 pieces will ever exist. This limited edition represents the pinnacle of our craft, featuring premium materials and exclusive design elements.",
      designer: "Benzo Studio",
      timeline: ["Concept: Exclusivity", "Craft: Premium Materials", "Legacy: Collector's Item"],
    },
  },
]

const categories = [
  "All",
  "Street Culture",
  "Minimalist",
  "Statement Pieces",
  "Cultural Heritage",
  "Designer Collaborations",
  "Limited Editions",
]

interface ProductGridProps {
  onAddToCart: (product: any, size: string, color: string) => void
}

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  const filteredTshirts =
    selectedCategory === "All" ? tshirts : tshirts.filter((shirt) => shirt.category === selectedCategory)

  return (
    <div className="relative z-20 p-6 pt-0">
      {/* Category Navigation */}
      <div className="mb-8">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-light whitespace-nowrap transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredTshirts.map((tshirt) => (
          <div key={tshirt.id} onClick={() => setSelectedProduct(tshirt)} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-300">
              <div className="aspect-square">
                <img
                  src={tshirt.images[0] || "/placeholder.svg"}
                  alt={tshirt.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">{tshirt.name}</h3>
                <p className="text-white/60 text-xs mb-2">{tshirt.category}</p>
                <p className="text-white font-medium text-sm">₹{tshirt.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={onAddToCart} />
      )}
    </div>
  )
}
