// src/App.tsx
import "./App.css";

function App() {
  return (
    <div className="home">
      {/* Header */}
      <header className="header">
        <div className="logo">⚡ MyApp</div>
        <nav>
          <a href="#">Home</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to <span>MyApp</span></h1>
        <p>Your modern React + Vite starter homepage 🚀</p>
        <button>Get Started</button>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>⚡ Fast</h3>
            <p>Powered by Vite for ultra-fast development.</p>
          </div>
          <div className="feature-card">
            <h3>🛠️ Type Safe</h3>
            <p>Built with TypeScript to catch errors early.</p>
          </div>
          <div className="feature-card">
            <h3>🌐 Modern</h3>
            <p>Uses React 18 with hooks and functional components.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <p>© {new Date().getFullYear()} MyApp. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
