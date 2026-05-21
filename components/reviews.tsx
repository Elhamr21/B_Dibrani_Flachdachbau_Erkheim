"use client"

import { Star, ExternalLink, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    text: "Professionelle Arbeit, termingerecht und sauber. Sehr zu empfehlen!",
    rating: 5,
    initials: "M.S."
  },
  {
    text: "Kompetente Beratung und ausgeführte Flachdach-Reparatur. Jederzeit wieder.",
    rating: 5,
    initials: "T.K."
  },
  {
    text: "Fairer Preis, nettes Team, top Qualität. Bester Dachdecker im Unterallgäu.",
    rating: 5,
    initials: "H.W."
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 lg:py-40 bg-muted relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-6">
            <span className="w-8 h-px bg-accent" />
            Kundenstimmen
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight">
            Was unsere Kunden sagen
          </h2>

          {/* Premium Google Rating Badge */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-card px-6 sm:px-8 py-4 sm:py-5 rounded-2xl shadow-lg border border-border/50">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 sm:h-6 sm:w-6 fill-accent text-accent" />
                ))}
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-primary">5.0</span>
            </div>
            <div className="hidden sm:block w-px h-8 bg-border" />
            <div className="text-center sm:text-left">
              <div className="text-primary font-semibold">Ausgezeichnet</div>
              <div className="text-muted-foreground text-sm">4 Bewertungen auf Google</div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="group relative bg-card rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-border/50"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-2 md:-top-5 md:-left-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-accent rounded-xl flex items-center justify-center shadow-lg">
                  <Quote className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
              </div>

              <div className="pt-4">
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                
                {/* Quote Text */}
                <p className="text-primary text-base md:text-lg leading-relaxed mb-6">
                  {`"${testimonial.text}"`}
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center font-semibold text-sm">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-primary">Verifizierter Kunde</div>
                    <div className="text-xs text-muted-foreground">Google Bewertung</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:-translate-y-0.5"
          >
            <a
              href="https://www.google.com/maps/search/B.+Dibrani+Flachdachbau+Erkheim"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              Alle Bewertungen auf Google ansehen
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
