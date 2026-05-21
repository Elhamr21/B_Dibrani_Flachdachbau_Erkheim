"use client"

import { Droplets, Home, LayoutGrid, Sun, Car, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Droplets,
    title: "Abdichtung",
    description:
      "Professionelle Abdichtungslösungen für Flachdächer aller Art. Zuverlässiger Schutz vor Feuchtigkeit und Witterung.",
    highlight: "Garantierte Dichtigkeit"
  },
  {
    icon: Home,
    title: "Dächer",
    description:
      "Fachgerechte Neuinstallation, Sanierung und Reparatur von Flachdächern für Wohn- und Gewerbegebäude.",
    highlight: "Neubau & Sanierung"
  },
  {
    icon: LayoutGrid,
    title: "Balkone",
    description:
      "Hochwertige Balkonabdichtung und -sanierung. Langlebige Lösungen für trockene und sichere Balkone.",
    highlight: "Langlebige Lösungen"
  },
  {
    icon: Sun,
    title: "Terrassen",
    description:
      "Professionelle Terrassenabdichtung und -gestaltung. Schützen Sie Ihre Terrasse vor Wasser und Frost.",
    highlight: "Wetter- & Frostschutz"
  },
  {
    icon: Car,
    title: "Garagen",
    description:
      "Zuverlässige Garagendachabdichtung und -sanierung. Optimaler Schutz für Ihre Fahrzeuge und Geräte.",
    highlight: "Optimaler Schutz"
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 lg:py-40 bg-primary relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-6">
            <span className="w-8 h-px bg-accent" />
            Unsere Leistungen
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Flachdach-Services
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Von der Abdichtung bis zur Sanierung — professionelle Lösungen für Dächer, Balkone, Terrassen und Garagen
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 hover:bg-white/10 hover:border-accent/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-xl bg-accent/20 text-accent mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <service.icon className="h-6 w-6 md:h-7 md:w-7" />
              </div>
              
              {/* Content */}
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                {service.title}
              </h3>
              <span className="inline-block text-accent text-xs font-medium uppercase tracking-wider mb-3">
                {service.highlight}
              </span>
              <p className="text-white/60 text-sm leading-relaxed hidden sm:block">
                {service.description}
              </p>
              
              {/* Arrow indicator */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="h-5 w-5 text-accent" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 md:mt-16">
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-accent font-semibold text-lg group hover:gap-3 transition-all duration-300"
          >
            Kostenlose Beratung anfragen
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
