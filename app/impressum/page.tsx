import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: 'Impressum | Flachdachbau Dibrani Erkheim',
  description: 'Impressum und Kontaktinformationen von Dachdecker Flachdachbau Dibrani Erkheim'
}

export default function Impressum() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <Link href="/" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8">
            <ArrowLeft className="h-5 w-5" />
            Zurück zur Startseite
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-12 text-foreground">Impressum</h1>
          
          <div className="prose prose-invert max-w-none space-y-8 text-foreground/90">
            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Angaben gemäß § 5 TMG</h2>
              <div className="space-y-3">
                <p>
                  <strong>Dachdecker Flachdachbau Dibrani</strong><br />
                  Babenhauser Str. 17<br />
                  87746 Erkheim<br />
                  Deutschland
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Kontaktinformationen</h2>
              <div className="space-y-3">
                <p>
                  <strong>Telefon:</strong> +49 170 2257975<br />
                  <strong>E-Mail:</strong> bdibrani.flachdachbau@gmail.com
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Vertreten durch</h2>
              <div className="space-y-3">
                <p>
                  Besitzer und Geschäftsführer:<br />
                  Bashkim Dibrani
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Berufliche Qualifikationen</h2>
              <div className="space-y-3">
                <p>
                  Meister im Dachdeckerhandwerk<br />
                  Spezialist für Flachdacharbeiten
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
              <div className="space-y-3">
                <p>
                  Berufsbezeichnung: Dachdecker<br />
                  Berufsrechtliche Regelungen: Handwerksordnung (HwO)
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Kammer und Innung</h2>
              <div className="space-y-3">
                <p>
                  Mitglied der Dachdeckerinnung Unterallgäu
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Haftungsausschluss</h2>
              <div className="space-y-3 text-sm">
                <p>
                  <strong>Haftung für Inhalte:</strong> Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 des TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                </p>
                <p>
                  <strong>Haftung für Links:</strong> Unsere Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Falls wir Rechtsverletzungen feststellen, werden wir derartige Links sofort entfernen.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Urheberrecht</h2>
              <div className="space-y-3 text-sm">
                <p>
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des Autors oder Urhebers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Datenschutz</h2>
              <div className="space-y-3 text-sm">
                <p>
                  Nähere Informationen zum Datenschutz entnehmen Sie bitte unserer <a href="/datenschutz" className="text-accent hover:underline">Datenschutzerklärung</a>.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
