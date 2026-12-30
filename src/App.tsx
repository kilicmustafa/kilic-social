export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">Kilic <span>Social</span></div>
          <nav>
            <a href="#services">Leistungen</a>
            <a href="#work">Work</a>
            <a href="#contact" className="btn">Kontakt</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-badge">Social Media & Marketing</div>
          <h1>Content that stops the scroll.</h1>
          <p>Strategie, Instagram & TikTok, Content Creation und Meta Ads — messbar und markenkonform.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Erstgespräch vereinbaren</a>
            <a href="#services" className="btn btn-outline">Leistungen ansehen</a>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <h2>Leistungen</h2>
          <div className="grid">
            <div className="card">
              <h3>Social Media Strategy</h3>
              <p>Analyse, Positionierung und Content-Strategie für Ihre Marke.</p>
            </div>
            <div className="card">
              <h3>Instagram & TikTok</h3>
              <p>Plattformspezifische Inhalte, Reels und organische Reichweite.</p>
            </div>
            <div className="card">
              <h3>Content Creation</h3>
              <p>Text, Grafik und visuelle Inhalte für Ihre Kanäle.</p>
            </div>
            <div className="card">
              <h3>Meta Ads</h3>
              <p>Zielgerichtete Kampagnen auf Facebook & Instagram.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Lass uns starten</h2>
          <p>Schreib mir und wir schauen gemeinsam, wie wir deine Social Media Präsenz aufbauen.</p>
          <a href="mailto:kontakt@kilicmustafa.de" className="btn btn-primary">E-Mail schreiben</a>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Kilic Consulting · Social Media</p>
        </div>
      </footer>
    </div>
  )
}
