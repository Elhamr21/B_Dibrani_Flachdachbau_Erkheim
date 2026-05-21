"use client"

import { Phone, Mail, Clock, MapPin, Navigation, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "+49 170 2257975",
    href: "tel:+491702257975",
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: "bdibrani.flachdachbau@gmail.com",
    href: "mailto:bdibrani.flachdachbau@gmail.com",
  },
  {
    icon: Clock,
    label: "Geschäftszeiten",
    value: "Mo.–Fr. | Geschlossen ab 18 Uhr",
    href: null,
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "Babenhauser Str. 17, 87746 Erkheim",
    href: null,
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 lg:py-40 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-[0.15em] mb-6">
            <span className="w-8 h-px bg-accent" />
            Kontakt
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-6 tracking-tight">
            Kontakt & Anfahrt
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Rufen Sie uns an oder schreiben Sie uns — wir freuen uns auf Ihre Anfrage
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 md:gap-12">
          {/* Contact Info - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Card */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border/50">
              <div className="space-y-5 md:space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4 group">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-primary font-medium hover:text-accent transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-primary font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 mt-8">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white rounded-full shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <a href="tel:+491702257975" className="flex items-center justify-center gap-2">
                    <Phone className="h-5 w-5" />
                    Jetzt anrufen
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 hover:-translate-y-0.5"
                >
                  <a
                    href="mailto:bdibrani.flachdachbau@gmail.com"
                    className="flex items-center justify-center gap-2"
                  >
                    <Mail className="h-5 w-5" />
                    E-Mail schreiben
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Map - Takes 3 columns */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border/50 h-[350px] md:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2662.5!2d10.2647!3d48.0589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479c7b8b5a3f8e7d%3A0x123456789!2sBabenhauser%20Str.%2017%2C%2087746%20Erkheim!5e0!3m2!1sde!2sde!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Standort Dachdecker Flachdachbau Dibrani Erkheim"
              />
            </div>
            <Button
              asChild
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full py-6 font-medium transition-all duration-300 hover:-translate-y-0.5"
            >
              <a
                href="https://www.google.com/maps/dir//Babenhauser+Str.+17,+87746+Erkheim"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <Navigation className="h-5 w-5" />
                Route planen
                <ArrowRight className="h-4 w-4 ml-1" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
