"use client"

import { useState } from "react"
import { MapPin, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DachabdichtungErkheim-JSzI1TjwsWuAwPi93cseJlYxpBjFDS.jpg",
    alt: "Dachabdichtung, Erkheim",
    title: "Dachabdichtung",
    location: "Erkheim",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Flachdach-SanierungBabenhausen-lwmNpiwrzY4uMnwVnq1NdWcMo73Ukz.jpg",
    alt: "Flachdach-Sanierung, Babenhausen",
    title: "Flachdach-Sanierung",
    location: "Babenhausen",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BalkonabdichtungMemmingen-HE4yIxT9miRGILRGOaKcC0vNB0saUK.jpg",
    alt: "Balkonabdichtung, Memmingen",
    title: "Balkonabdichtung",
    location: "Memmingen",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TerrassenabdichtungOttobeuren-PMQWkcrj6EuJ3G3ieAinYqZ4QDrFpm.jpg",
    alt: "Terrassenabdichtung, Ottobeuren",
    title: "Terrassenabdichtung",
    location: "Ottobeuren",
  },
]

const stats = [
  { value: "50+", label: "Projekte" },
  { value: "10+", label: "Jahre Erfahrung" },
  { value: "100%", label: "Zufriedenheit" },
]

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="gallery" className="py-24 md:py-32 lg:py-40 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-6">
            <span className="w-8 h-px bg-accent" />
            Unsere Projekte
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-6 tracking-tight">
            Referenzen aus der Praxis
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Sehen Sie unsere Arbeit — echte Projekte aus Erkheim und Umgebung
          </p>
        </div>

        {/* Gallery Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <button
              key={project.title + project.location}
              onClick={() => openLightbox(index)}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-4 cursor-pointer aspect-[16/10]"
            >
              {/* Image */}
              <img
                src={project.src}
                alt={project.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Content - Always visible */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8">
                <div className="transform transition-transform duration-500 group-hover:translate-y-0">
                  <h3 className="text-white font-bold text-xl md:text-2xl mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-white/80">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="text-sm md:text-base">{project.location}</span>
                  </div>
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                <ZoomIn className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
            </button>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 md:mt-20 grid grid-cols-3 gap-4 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center py-6 md:py-8 bg-muted rounded-2xl">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:bg-white/10 z-50 w-12 h-12"
            onClick={closeLightbox}
          >
            <X className="h-6 w-6" />
            <span className="sr-only">Schliessen</span>
          </Button>

          {/* Navigation - Previous */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 z-50 w-12 h-12"
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
          >
            <ChevronLeft className="h-8 w-8" />
            <span className="sr-only">Vorheriges Bild</span>
          </Button>

          {/* Navigation - Next */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 z-50 w-12 h-12"
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
          >
            <ChevronRight className="h-8 w-8" />
            <span className="sr-only">Nachstes Bild</span>
          </Button>

          {/* Image Container */}
          <div 
            className="max-w-6xl max-h-[85vh] w-full mx-4 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={projects[currentIndex].src}
              alt={projects[currentIndex].alt}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="text-center mt-6">
              <h3 className="text-white text-xl md:text-2xl font-bold">
                {projects[currentIndex].title}
              </h3>
              <p className="text-white/70 flex items-center justify-center gap-2 mt-2">
                <MapPin className="h-4 w-4 text-accent" />
                {projects[currentIndex].location}
              </p>
              <div className="flex items-center justify-center gap-2 mt-4">
                {projects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? 'bg-accent w-8' : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
