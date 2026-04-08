import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addEducation, updateEducation, removeEducation } from '../../store/resumeSlice';

export default function EducationForm() {
  const dispatch = useDispatch();
  const education = useSelector((state) => state.resume.education);

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>Education</h2>
        <button className="btn btn-secondary" onClick={() => dispatch(addEducation())} style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
          + Add Education
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {education.map((edu) => (
          <div key={edu.id} style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '12px', position: 'relative' }}>
            <button 
              onClick={() => dispatch(removeEducation(edu.id))}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
            >
              × Remove
            </button>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>School / University</label>
                <input 
                  value={edu.school}
                  onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'school', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Harvard University"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Degree</label>
                <input 
                  value={edu.degree}
                  onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'degree', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. BS Computer Science"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Start Date</label>
                <input 
                  value={edu.startDate}
                  onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'startDate', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Sep 2016"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>End Date</label>
                <input 
                  value={edu.endDate}
                  onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'endDate', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. May 2020"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
