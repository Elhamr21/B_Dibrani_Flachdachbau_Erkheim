"use client"

import { Phone, FileText, Star, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="start"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/main-SJzm3paNPbBF5pr3JRhaKxxTHex1Ro.png"
          alt="Professionelle Dachdecker bei der Flachdachinstallation"
          className="w-full h-full object-cover scale-105"
        />
        {/* Lighter Overlay for Better Image Visibility */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-32">
        {/* Main Company Name */}
        <h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 md:mb-6 tracking-tight"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        >
          <span className="block">Dachdecker Flachdachbau</span>
          <span className="block">Dibrani Erkheim</span>
        </h1>

        {/* Tagline */}
        <p 
          className="text-xl sm:text-2xl md:text-3xl text-white font-medium mb-4"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}
        >
          Meisterhafter Flachdachbau aus Erkheim
        </p>

        {/* Supporting Text */}
        <p 
          className="text-base sm:text-lg md:text-xl text-white/90 font-light mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
        >
          Zuverlässig · Regional · Qualität seit über 10 Jahren
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white text-base md:text-lg px-8 py-6 md:py-7 rounded-full font-medium shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            <a href="tel:+491702257975" className="flex items-center justify-center gap-3">
              <Phone className="h-5 w-5" />
              Jetzt anrufen
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-white/5 border-white/30 text-white hover:bg-white hover:text-primary text-base md:text-lg px-8 py-6 md:py-7 rounded-full font-medium backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            <a href="#contact" className="flex items-center justify-center gap-3">
              <FileText className="h-5 w-5" />
              Kostenloses Angebot
            </a>
          </Button>
        </div>

        {/* Trust Indicators - Glassmorphism Card */}
        <div className="inline-flex flex-wrap justify-center items-center gap-4 md:gap-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 md:px-10 md:py-5">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-white font-semibold text-sm md:text-base">5.0</span>
          </div>
          
          <div className="hidden sm:block w-px h-6 bg-white/20" />
          
          {/* Experience */}
          <div className="flex items-center gap-2 text-white/90 text-sm md:text-base">
            <Clock className="h-4 w-4 md:h-5 md:w-5 text-accent" />
            <span className="font-medium">10+ Jahre</span>
          </div>
          
          <div className="hidden sm:block w-px h-6 bg-white/20" />
          
          {/* Projects */}
          <div className="flex items-center gap-2 text-white/90 text-sm md:text-base">
            <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-accent" />
            <span className="font-medium">50+ Projekte</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}
