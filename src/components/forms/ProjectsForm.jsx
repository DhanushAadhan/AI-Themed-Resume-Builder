import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addProject, updateProject, removeProject } from '../../store/resumeSlice';
import { enhanceResumeText } from '../../services/aiService';

export default function ProjectsForm() {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.resume.projects);
  const [enhancingItems, setEnhancingItems] = useState({});

  const handleEnhance = async (id, text) => {
    if (!text) return alert("Write a brief description first.");
    setEnhancingItems(prev => ({ ...prev, [id]: true }));
    try {
      const improvedText = await enhanceResumeText(text, 'bullet');
      dispatch(updateProject({ id, field: 'description', value: improvedText }));
    } catch (err) {
      alert(err.message);
    } finally {
      setEnhancingItems(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>Projects</h2>
        <button className="btn btn-secondary" onClick={() => dispatch(addProject())} style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
          + Add Project
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {projects.map((project) => (
          <div key={project.id} style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '12px', position: 'relative' }}>
            <button 
              onClick={() => dispatch(removeProject(project.id))}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
            >
              × Remove
            </button>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', marginTop: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Project Name</label>
                <input 
                  value={project.name}
                  onChange={(e) => dispatch(updateProject({ id: project.id, field: 'name', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. AI Content Generator"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tech Stack</label>
                <input 
                  value={project.techStack}
                  onChange={(e) => dispatch(updateProject({ id: project.id, field: 'techStack', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. React, Node.js, Python"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Start Date</label>
                <input 
                  value={project.startDate}
                  onChange={(e) => dispatch(updateProject({ id: project.id, field: 'startDate', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Jan 2024"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>End Date</label>
                <input 
                  value={project.endDate}
                  onChange={(e) => dispatch(updateProject({ id: project.id, field: 'endDate', value: e.target.value }))}
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                  placeholder="e.g. Present"
                />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Description</label>
                <button 
                  onClick={() => handleEnhance(project.id, project.description)}
                  disabled={enhancingItems[project.id]}
                  style={{ 
                    cursor: enhancingItems[project.id] ? 'wait' : 'pointer', 
                    opacity: (!project.description || enhancingItems[project.id]) ? 0.6 : 1,
                    padding: '0.3rem 0.6rem', fontSize: '0.75rem', background: 'var(--accent-gradient)', 
                    color: '#000', border: 'none', borderRadius: '4px', fontWeight: 'bold' 
                  }}
                >
                  {enhancingItems[project.id] ? '✨ Enhancing...' : '✨ Enhance'}
                </button>
              </div>
              <textarea 
                value={project.description}
                onChange={(e) => dispatch(updateProject({ id: project.id, field: 'description', value: e.target.value }))}
                rows={3}
                style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
                placeholder="Bullet points describing the goal and metrics..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
