import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const [isHovered, setIsHovered] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const navigate = useNavigate();

  return (
    <div style={{ overflowY: 'auto', overflowX: 'hidden', height: '100vh', scrollBehavior: 'smooth', width: '100%' }}>
      
      {/* --- MODALS --- */}
      {showLogin && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="glass-panel" style={{ width: '400px', position: 'relative' }}>
            <button onClick={() => setShowLogin(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
            <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Sign In</h2>
            <input type="email" placeholder="Email" style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '8px' }} />
            <input type="password" placeholder="Password" style={{ width: '100%', padding: '0.75rem', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '8px' }} />
            <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }} onClick={() => setShowLogin(false)}>Login via Email</button>
            <div style={{ textAlign: 'center', margin: '1rem 0', color: 'var(--text-secondary)' }}>or</div>
            <button className="btn btn-secondary" style={{ width: '100%', background: '#fff', color: '#000', fontWeight: 'bold' }}>Continue with Google</button>
          </div>
        </div>
      )}

      {showTemplates && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="glass-panel" style={{ width: '600px', position: 'relative', textAlign: 'center' }}>
            <button onClick={() => setShowTemplates(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
            <h2 style={{ marginBottom: '1rem' }}>Premium Templates</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Currently, we offer the perfectly optimized "ATS Minimalist" template. Pro templates are coming soon!</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem 1rem', borderRadius: '8px', border: '1px solid #10b981' }}>Applicant Standard</div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2rem 1rem', borderRadius: '8px', opacity: 0.5 }}>Executive (Soon)</div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2rem 1rem', borderRadius: '8px', opacity: 0.5 }}>Creative (Soon)</div>
            </div>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
          <div style={{ fontWeight: '700', fontSize: '1.5rem', letterSpacing: '1px' }}>
            Resume<span className="text-gradient">AI</span>
          </div>
          <nav>
            <button onClick={() => setShowTemplates(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', marginRight: '1.5rem', color: 'var(--text-primary)', fontSize: '1rem' }}>Templates</button>
            <a href="#features" style={{ marginRight: '1.5rem', color: 'var(--text-primary)', textDecoration: 'none' }}>Features</a>
            <button className="btn btn-secondary" onClick={() => setShowLogin(true)}>Sign In</button>
          </nav>
        </header>

        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'center' }}>
          <div 
            className="glass-panel animate-float"
            style={{ maxWidth: '800px', width: '100%' }}
          >
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
              Build Your Unfair Advantage with <br/>
              <span className="text-gradient">Next-Gen AI Resumes</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
              Transform your career trajectory instantly. Our smart engine analyzes your skills and formulates a premium, ATS-optimized profile that makes you undeniable.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button 
                className="btn btn-primary"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
                onClick={() => navigate('/editor')}
              >
                Start Building Now
              </button>
              <a href="#examples" className="btn btn-secondary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                View Examples
              </a>
            </div>
          </div>
        </main>
      </div>

      {/* --- FEATURES SECTION --- */}
      <section id="features" style={{ minHeight: '80vh', padding: '6rem 2rem', background: 'rgba(0,0,0,0.3)' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '4rem' }}>Why Choose <span className="text-gradient">ResumeAI?</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
          
          <div className="glass-panel" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
            <h3 style={{ marginBottom: '1rem' }}>Gemini AI Powered</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Click the Magic Wand tool to instantly rewrite sloppy job descriptions into highly-professional, metric-driven achievements.</p>
          </div>

          <div className="glass-panel" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
            <h3 style={{ marginBottom: '1rem' }}>ATS-Optimized Output</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Our PDF engine compiles your data into a strict, machine-readable format guaranteed to pass HR scanning robots.</p>
          </div>

          <div className="glass-panel" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
            <h3 style={{ marginBottom: '1rem' }}>Live Split-Screen</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Never guess what your resume looks like. With our dual-pane editor, see your document assemble perfectly in real-time as you type.</p>
          </div>

        </div>
      </section>

      {/* --- EXAMPLES SECTION --- */}
      <section id="examples" style={{ minHeight: '60vh', padding: '6rem 2rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem' }}>Built for professionals.</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>Stop wrestling with Word documents. Generate a flawless PDF in minutes.</p>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '8px', padding: '2rem', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', cursor: 'pointer' }} onClick={() => navigate('/editor')}>
          {/* Mock Document Visual */}
          <div style={{ width: '40%', height: '8px', background: '#e5e7eb', marginBottom: '1rem' }}></div>
          <div style={{ width: '60%', height: '16px', background: '#111827', marginBottom: '2rem' }}></div>
          
          <div style={{ width: '100%', height: '1px', background: '#e5e7eb', marginBottom: '2rem' }}></div>
          
          <div style={{ width: '30%', height: '12px', background: '#374151', marginBottom: '1rem' }}></div>
          <div style={{ width: '100%', height: '8px', background: '#e5e7eb', marginBottom: '0.5rem' }}></div>
          <div style={{ width: '90%', height: '8px', background: '#e5e7eb', marginBottom: '0.5rem' }}></div>
          <div style={{ width: '95%', height: '8px', background: '#e5e7eb', marginBottom: '2rem' }}></div>

          <div style={{ width: '30%', height: '12px', background: '#374151', marginBottom: '1rem' }}></div>
          <div style={{ width: '100%', height: '8px', background: '#e5e7eb', marginBottom: '0.5rem' }}></div>
          <div style={{ width: '85%', height: '8px', background: '#e5e7eb', marginBottom: '0.5rem' }}></div>
          
          <div style={{ textAlign: 'center', marginTop: '3rem', color: '#3b82f6', fontWeight: 'bold' }}>
            Click anywhere to jump into the Editor!
          </div>
        </div>
      </section>

    </div>
  );
}
