"use client"

import Header from "@/components/header"
import ShaderBackground from "@/components/shader-background"

export default function BenzoHomepage() {
  return (
    <ShaderBackground>
      <Header />

      {/* Main content centered for mobile-first design */}
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="max-w-md mx-auto space-y-8">
          {/* Brand name */}
          <h1 className="text-5xl sm:text-6xl font-bold text-white tracking-tight mb-8">
            <span className="font-light">BEN</span>
            <span className="font-bold">ZO</span>
          </h1>

          {/* Navigation links as content */}
          <nav className="space-y-4 text-white/80">
            <div className="text-lg font-light tracking-wide">Collections</div>
            <div className="text-lg font-light tracking-wide">About</div>
            <div className="text-lg font-light tracking-wide">Contact</div>
          </nav>

          {/* Main headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tight font-light text-white mb-6 leading-tight">
            <span className="font-medium italic">Stories</span> You
            <br />
            <span className="font-light tracking-tight text-white">Can Wear</span>
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base font-light text-white/70 leading-relaxed max-w-sm mx-auto">
            Each design carries a narrative. From street culture to minimalist aesthetics, discover T-shirts that speak
            your language and tell your story.
          </p>
        </div>
      </div>
    </ShaderBackground>
  )
}
