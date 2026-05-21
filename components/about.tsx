"use client"

import { Award, Clock, MapPin, ArrowRight } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Qualität",
    description: "Hochwertige Materialien und fachmännische Ausführung für langlebige Ergebnisse",
  },
  {
    icon: Clock,
    title: "Zuverlässigkeit", 
    description: "Termingerechte Projektabwicklung und transparente, faire Preisgestaltung",
  },
  {
    icon: MapPin,
    title: "Regional",
    description: "Ihr lokaler Partner im Unterallgäu mit persönlicher Betreuung vor Ort",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 lg:py-40 bg-background relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-6">
              <span className="w-8 h-px bg-accent" />
              Über uns
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-6 tracking-tight leading-[1.1]">
              Dachdecker Flachdachbau
              <span className="block text-muted-foreground font-normal text-2xl sm:text-3xl md:text-4xl mt-2">
                Dibrani Erkheim
              </span>
            </h2>
            <div className="space-y-5 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                Ihr zuverlässiger Partner für Flachdachbau in Erkheim und dem gesamten Unterallgäu. 
                Wir verbinden traditionelles Handwerk mit modernen Technologien.
              </p>
              <p>
                Mit handwerklicher Präzision, hochwertigen Materialien und jahrelanger Erfahrung 
                realisieren wir Flachdach-Projekte, die halten — von der Neuinstallation bis zur 
                fachgerechten Sanierung.
              </p>
            </div>
            
            {/* CTA Link */}
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 text-accent font-semibold mt-8 group hover:gap-3 transition-all duration-300"
            >
              Kostenlose Beratung anfragen
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/uberuns-uS3J5wJNCSTOO94JOklLYorTXjKCKb.jpg"
                  alt="Moderne Terrassenüberdachung mit Metalldach"
                  className="w-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-4 md:-bottom-8 md:-left-8 glass-dark rounded-xl p-4 md:p-6 shadow-2xl">
                <div className="text-4xl md:text-5xl font-bold text-white mb-1">10+</div>
                <div className="text-white/70 text-sm md:text-base font-medium">Jahre Erfahrung</div>
              </div>
              
              {/* Decorative Element */}
              <div className="absolute -top-4 -right-4 w-24 h-24 md:w-32 md:h-32 border-2 border-accent/20 rounded-2xl -z-10" />
            </div>
          </div>
        </div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-20 md:mt-28">
          {values.map((value, index) => (
            <div 
              key={value.title} 
              className="group relative bg-card rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-border/50 accent-border-left overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-xl bg-accent/10 text-accent mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <value.icon className="h-7 w-7 md:h-8 md:w-8" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
