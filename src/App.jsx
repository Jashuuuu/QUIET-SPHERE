import React from 'react';
import { Globe, Headphones, Ear, Box, Sparkles } from 'lucide-react';

function App() {
  return (
    <>
      {/* Navigation */}
      <nav className="navbar container">
        <div className="logo-container">
          <div className="logo-icon"></div>
          <span className="logo-text">QuietSphere</span>
        </div>
        <a href="#preorder" className="btn-primary">Pre-order Now</a>
      </nav>

      {/* Hero Section */}
      <header className="hero container">
        <h1>
          Create Your <br />
          <span className="text-gradient">Own Silence.</span>
        </h1>
        <p>A personal silence zone anywhere.</p>
        
        <div className="hero-image-container">
          <div className="halo"></div>
          {/* Using a placeholder device.png/jpg, replace with your actual JPEG! */}
          <img src="/device.png" alt="QuietSphere Device" className="hero-image" />
        </div>
        
        <a href="#features" className="btn-primary">Experience QuietSphere today</a>
      </header>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="text-gradient" style={{ fontSize: '2.5rem' }}>Silence. On Demand.</h2>
            <p>Built for students, professionals, and travelers.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Globe size={32} />
              </div>
              <h3>Noise Cancellation Bubble</h3>
              <p>Cancels all noise within 1-2 meters using directional sound cancellation.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Headphones size={32} />
              </div>
              <h3>No Headphones Needed</h3>
              <p>Create a quiet bubble without wearing anything. Unobtrusive and comfortable.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Ear size={32} />
              </div>
              <h3>Smart Sound Awareness</h3>
              <p>Allows awareness of important sounds like voices or announcements.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Box size={32} />
              </div>
              <h3>Portable & Compact</h3>
              <p>Small enough to fit on any desk or travel with you wherever you go.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info / Footer setup */}
      <section id="preorder" className="additional-info container">
        <h2>Support smarter, quieter environments for everyone.</h2>
        <p>Join the revolution in personal noise management. Pre-order now and get 20% off.</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            style={{ padding: '0.75rem 1.5rem', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.2)', width: '300px', outline: 'none', background: 'rgba(255,255,255,0.05)', color: 'white' }}
          />
          <button className="btn-primary">Secure My Spot</button>
        </div>
      </section>

      <footer>
        <div className="footer-logo">QuietSphere</div>
        <p>&copy; {new Date().getFullYear()} QuietSphere. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
