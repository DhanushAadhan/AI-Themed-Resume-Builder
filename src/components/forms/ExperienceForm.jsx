import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addExperience, updateExperience, removeExperience } from '../../store/resumeSlice';
import { enhanceResumeText } from '../../services/aiService';

export default function ExperienceForm() {
  const dispatch = useDispatch();
  const experience = useSelector((state) => state.resume.experience);
  const [enhancingItems, setEnhancingItems] = useState({});

  const handleEnhance = async (id, text) => {
    if (!text) return alert("Write a brief description first.");
    setEnhancingItems(prev => ({ ...prev, [id]: true }));
    try {
      const improvedText = await enhanceResumeText(text, 'bullet');
      dispatch(updateExperience({ id, field: 'description', value: improvedText }));
    } catch (err) {
      alert(err.message);
    } finally {
      setEnhancingItems(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>Work Experience</h2>
        <button className="btn btn-secondary" onClick={() => dispatch(addExperience())} style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
          + Add Job
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {experience.map((job) => (
          <div key={job.id} style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '12px', position: 'relative' }}>
            <button 
              onClick={() => dispatch(removeExperience(job.id))}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
            >
              × Remove
            </button>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', marginTop: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Company</label>
                <input 
                  value={job.company}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, field: 'company', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Google"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Role</label>
                <input 
                  value={job.role}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, field: 'role', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Software Engineer"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Start Date</label>
                <input 
                  value={job.startDate}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, field: 'startDate', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Jan 2020"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>End Date</label>
                <input 
                  value={job.endDate}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, field: 'endDate', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Present"
                />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Description</label>
                <button 
                  onClick={() => handleEnhance(job.id, job.description)}
                  disabled={enhancingItems[job.id]}
                  style={{ 
                    cursor: enhancingItems[job.id] ? 'wait' : 'pointer', 
                    opacity: (!job.description || enhancingItems[job.id]) ? 0.6 : 1,
                    padding: '0.3rem 0.6rem', fontSize: '0.75rem', background: 'var(--accent-gradient)', 
                    color: '#000', border: 'none', borderRadius: '4px', fontWeight: 'bold' 
                  }}
                >
                  {enhancingItems[job.id] ? '✨ Enhancing...' : '✨ Enhance'}
                </button>
              </div>
              <textarea 
                value={job.description}
                onChange={(e) => dispatch(updateExperience({ id: job.id, field: 'description', value: e.target.value }))}
                rows={3}
                style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
                placeholder="List your achievements..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
