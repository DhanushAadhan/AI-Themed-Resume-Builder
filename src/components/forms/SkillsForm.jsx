import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addSkill, removeSkill } from '../../store/resumeSlice';

export default function SkillsForm() {
  const dispatch = useDispatch();
  const skills = useSelector((state) => state.resume.skills);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch(addSkill(inputValue));
      setInputValue('');
    }
  };

  return (
    <div style={{ marginBottom: '3rem' }}>
      <h2 style={{ marginBottom: '1.5rem', margin: 0 }}>Skills</h2>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <input 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ flex: 1, padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
          placeholder="e.g. React.js, Python, Project Management"
        />
        <button type="submit" className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem' }}>Add</button>
      </form>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        {skills.map((skill, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', background: 'var(--accent-primary)', color: '#fff', padding: '0.4rem 0.8rem', borderRadius: '16px', fontSize: '0.9rem' }}>
            <span>{skill}</span>
            <button 
              onClick={() => dispatch(removeSkill(skill))}
              style={{ marginLeft: '0.5rem', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', outline: 'none', opacity: 0.8 }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
