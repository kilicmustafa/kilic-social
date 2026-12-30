export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">Kilic <span>Social</span></div>
          <nav>
            <a href="#services">Leistungen</a>
            <a href="#process">Prozess</a>
            <a href="#contact" className="btn btn-sm">Kontakt</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-badge">Social Media & Marketing</div>
          <h1>Content that<br />stops the scroll.</h1>
          <p>Strategie, Instagram & TikTok, Content Creation und Meta Ads — messbar und markenkonform.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Erstgespräch vereinbaren</a>
            <a href="#services" className="btn btn-outline">Leistungen ansehen</a>
          </div>
        </div>
        <div className="hero-glow"></div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <span className="section-label">Leistungen</span>
          <h2>Was wir machen</h2>
          <div className="grid">
            <div className="card">
              <div className="card-num">01</div>
              <h3>Social Media Strategy</h3>
              <p>Analyse, Positionierung und Content-Strategie für deine Marke.</p>
            </div>
            <div className="card">
              <div className="card-num">02</div>
              <h3>Instagram & TikTok</h3>
              <p>Plattformspezifische Inhalte, Reels und organische Reichweite.</p>
            </div>
            <div className="card">
              <div className="card-num">03</div>
              <h3>Content Creation</h3>
              <p>Text, Grafik und visuelle Inhalte für deine Kanäle.</p>
            </div>
            <div className="card">
              <div className="card-num">04</div>
              <h3>Meta Ads</h3>
              <p>Zielgerichtete Kampagnen auf Facebook & Instagram.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="process">
        <div className="container">
          <span className="section-label">Prozess</span>
          <h2>Wie wir arbeiten</h2>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-num">01</div>
              <h3>Analyse</h3>
              <p>Ist-Zustand, Zielgruppe und Wettbewerb verstehen.</p>
            </div>
            <div className="process-step">
              <div className="step-num">02</div>
              <h3>Strategie</h3>
              <p>Content-Plan, Kanäle und KPIs festlegen.</p>
            </div>
            <div className="process-step">
              <div className="step-num">03</div>
              <h3>Umsetzung</h3>
              <p>Content erstellen, posten und Kampagnen starten.</p>
            </div>
            <div className="process-step">
              <div className="step-num">04</div>
              <h3>Optimierung</h3>
              <p>Daten auswerten und kontinuierlich verbessern.</p>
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
