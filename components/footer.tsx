"use client"

import { Star, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react"

const services = ["Abdichtung", "Dächer", "Balkone", "Terrassen", "Garagen"]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Flachdachbau Dibrani</h3>
            <p className="text-accent text-sm font-medium uppercase tracking-wider mb-4">Dachdecker Erkheim</p>
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
              <span className="ml-1 text-sm text-primary-foreground/80">
                5.0 (4 Bewertungen)
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Ihr zuverlässiger Partner für Flachdachbau in Erkheim und dem gesamten Unterallgäu.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-6 h-px bg-accent" />
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-primary-foreground/70 hover:text-accent transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/50 group-hover:bg-accent transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-6 h-px bg-accent" />
              Kontakt
            </h4>
            <div className="space-y-4 text-sm">
              <a
                href="tel:+491702257975"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors group"
              >
                <Phone className="h-4 w-4 text-accent" />
                +49 170 2257975
              </a>
              <a
                href="mailto:bdibrani.flachdachbau@gmail.com"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4 text-accent" />
                bdibrani.flachdachbau@gmail.com
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                <span>Babenhauser Str. 17<br />87746 Erkheim</span>
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-6 h-px bg-accent" />
              Rechtliches
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href="/impressum"
                className="flex items-center gap-1 text-primary-foreground/70 hover:text-accent transition-colors group"
              >
                Impressum
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="/datenschutz"
                className="flex items-center gap-1 text-primary-foreground/70 hover:text-accent transition-colors group"
              >
                Datenschutz
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
            <p>
              © {new Date().getFullYear()} Dachdecker Flachdachbau Dibrani Erkheim — Alle Rechte vorbehalten
            </p>
            <p className="flex items-center gap-1">
              Developed by <a href="https://clearline-ai.tech/" target="_blank" rel="noopener noreferrer" className="text-accent">
                ClearLine Tech
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
