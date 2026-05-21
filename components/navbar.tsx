"use client"

import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#start", label: "Start" },
  { href: "#about", label: "Über uns" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Referenzen" },
  { href: "#reviews", label: "Bewertungen" },
  { href: "#contact", label: "Kontakt" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#start" className="flex items-center gap-2 group">
            <span className={`text-lg lg:text-xl font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-primary' : 'text-white'
            }`}>
              Flachdachbau Dibrani
              <span className={`block text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${
                isScrolled ? 'text-accent' : 'text-accent'
              }`}>
                Dachdecker Erkheim
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 group ${
                  isScrolled 
                    ? 'text-muted-foreground hover:text-primary' 
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-4/5" />
              </a>
            ))}
            <Button 
              asChild 
              className="ml-4 bg-accent hover:bg-accent/90 text-white rounded-full px-6 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <a href="tel:+491702257975" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Anrufen
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled 
                ? 'text-primary hover:bg-muted' 
                : 'text-white hover:bg-white/10'
            }`}
            aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className={`py-4 space-y-1 ${isScrolled ? 'bg-white' : 'bg-black/80 backdrop-blur-md rounded-xl mb-4'}`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-base font-medium transition-colors rounded-lg ${
                  isScrolled 
                    ? 'text-muted-foreground hover:text-primary hover:bg-muted' 
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="px-4 pt-3">
              <Button 
                asChild 
                className="w-full bg-accent hover:bg-accent/90 text-white rounded-full shadow-lg shadow-accent/20"
              >
                <a href="tel:+491702257975" className="flex items-center justify-center gap-2">
                  <Phone className="h-4 w-4" />
                  Jetzt anrufen
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
