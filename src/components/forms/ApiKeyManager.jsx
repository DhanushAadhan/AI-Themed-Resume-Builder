import React, { useState, useEffect } from 'react';

export default function ApiKeyManager() {
  const [key, setKey] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('gemini_api_key');
    if (saved) {
      setKey(saved);
      setIsExpanded(false);
    }
  }, []);

  const handleSave = (e) => {
    setKey(e.target.value);
    localStorage.setItem('gemini_api_key', e.target.value);
  };

  if (!isExpanded) {
    return (
      <div style={{ marginBottom: '2rem', padding: '1rem', background: 'var(--glass-bg)', border: '1px solid #10b981', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#10b981', fontWeight: 'bold', fontSize: '0.9rem' }}>✨ AI Magic Active</span>
        <button onClick={() => setIsExpanded(true)} style={{ background: 'transparent', border: '1px solid #10b981', color: '#10b981', borderRadius: '4px', padding: '0.3rem 0.6rem', cursor: 'pointer', fontSize: '0.8rem' }}>
          Edit Key
        </button>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: '3rem', padding: '1.5rem', background: 'var(--glass-bg)', border: '1px solid #3b82f6', borderRadius: '12px', position: 'relative' }}>
      {key && (
        <button onClick={() => setIsExpanded(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#9ca3af', cursor: 'pointer', fontWeight: 'bold' }}>
          × Close
        </button>
      )}
      <h2 style={{ margin: '0 0 1rem 0', color: '#60a5fa' }}>✨ AI Settings</h2>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        To use the "Enhance with AI" buttons, you need a free connection to Google.
      </p>
      <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Google Gemini API Key</label>
      <input 
        type="password"
        value={key}
        onChange={handleSave}
        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.3)', border: '1px solid #3b82f6', borderRadius: '8px', color: '#fff', outline: 'none' }}
        placeholder="Paste your key here..."
      />
      <p style={{ fontSize: '0.85rem', color: '#9ca3af', marginTop: '0.75rem', lineHeight: '1.4' }}>
        Get your free key by clicking here: <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{color: '#60a5fa', textDecoration: 'underline'}}>Google AI Studio</a>. <br/>
        Click "Create API Key", copy the long string of letters, and paste it in the box above. It saves automatically!
      </p>
    </div>
  );
}
