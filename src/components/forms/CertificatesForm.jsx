import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addCertificate, updateCertificate, removeCertificate } from '../../store/resumeSlice';

export default function CertificatesForm() {
  const dispatch = useDispatch();
  const certificates = useSelector((state) => state.resume.certificates);

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>Certifications</h2>
        <button className="btn btn-secondary" onClick={() => dispatch(addCertificate())} style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
          + Add Cert
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {certificates.map((cert) => (
          <div key={cert.id} style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '12px', position: 'relative' }}>
            <button 
              onClick={() => dispatch(removeCertificate(cert.id))}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
            >
              × Remove
            </button>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginTop: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Certificate Name</label>
                <input 
                  value={cert.name}
                  onChange={(e) => dispatch(updateCertificate({ id: cert.id, field: 'name', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. AWS Solutions Architect"
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Issuing Organization</label>
                  <input 
                    value={cert.issuer}
                    onChange={(e) => dispatch(updateCertificate({ id: cert.id, field: 'issuer', value: e.target.value }))}
                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                    placeholder="e.g. Amazon Web Services"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Issue Date</label>
                  <input 
                    value={cert.date}
                    onChange={(e) => dispatch(updateCertificate({ id: cert.id, field: 'date', value: e.target.value }))}
                    style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                    placeholder="e.g. Aug 2024"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
