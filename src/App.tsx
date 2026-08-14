import './App.css'

function App() {
  return (
    <main className="app">
      <nav className="navbar">
        <h2>RafDev</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <p className="subtitle">FRONTEND DEVELOPER</p>

        <h1>
          Hello, I'm <span>RafDev</span>
        </h1>

        <p className="description">
          Saya sedang belajar dan mengembangkan website menggunakan
          React dan TypeScript.
        </p>

        <button>Get Started</button>
      </section>

      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          Saya fokus pada frontend development dan UI/UX design.
        </p>
      </section>

      <footer id="contact">
        <p>© 2026 RafDev. All rights reserved.</p>
      </footer>
    </main>
  )
}

export default App