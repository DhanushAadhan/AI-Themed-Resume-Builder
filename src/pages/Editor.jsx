import React, { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useReactToPrint } from 'react-to-print';
import { updatePersonalInfo } from '../store/resumeSlice';
import { enhanceResumeText } from '../services/aiService';
import ApiKeyManager from '../components/forms/ApiKeyManager';
import ExperienceForm from '../components/forms/ExperienceForm';
import InternshipsForm from '../components/forms/InternshipsForm';
import ProjectsForm from '../components/forms/ProjectsForm';
import EducationForm from '../components/forms/EducationForm';
import CertificatesForm from '../components/forms/CertificatesForm';
import SkillsForm from '../components/forms/SkillsForm';

export default function Editor() {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state.resume);
  const { personalInfo, experience, internships, projects, education, certificates, skills } = resume;
  
  const componentRef = useRef();
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handlePrint = useReactToPrint({
    contentRef: () => componentRef.current,
    documentTitle: `${personalInfo.fullName || 'Resume'}_Resume`,
  });

  const handlePersonalChange = (e) => {
    dispatch(updatePersonalInfo({ [e.target.name]: e.target.value }));
  };

  const handleEnhanceBio = async () => {
    if (!personalInfo.bio) return alert("Please type a short bio first to enhance it!");
    setIsEnhancing(true);
    try {
      const improvedText = await enhanceResumeText(personalInfo.bio, 'bio');
      dispatch(updatePersonalInfo({ bio: improvedText }));
    } catch (err) {
      alert(err.message);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', overflow: 'hidden' }}>
      {/* Left Panel: Form Entry */}
      <div className="no-print" style={{ width: '45%', padding: '2rem', background: 'var(--bg-base)', borderRight: '1px solid var(--glass-border)', overflowY: 'auto' }}>
        
        {/* API Key Box */}
        <ApiKeyManager />

        {/* Personal Info */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '2rem' }}>Personal Information</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Full Name</label>
              <input 
                name="fullName" value={personalInfo.fullName} onChange={handlePersonalChange}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="e.g. John Doe"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
              <input 
                name="email" value={personalInfo.email} onChange={handlePersonalChange}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="e.g. john@example.com"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Phone Number</label>
              <input 
                name="phone" value={personalInfo.phone || ''} onChange={handlePersonalChange}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="e.g. (123) 456-7890"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>LinkedIn Profile URL</label>
              <input 
                name="linkedin" value={personalInfo.linkedin || ''} onChange={handlePersonalChange}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="e.g. https://linkedin.com/in/johndoe"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>GitHub Profile URL</label>
              <input 
                name="github" value={personalInfo.github || ''} onChange={handlePersonalChange}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }}
                placeholder="e.g. https://github.com/johndoe"
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label style={{ color: 'var(--text-secondary)', margin: 0 }}>Professional Bio</label>
                <button 
                  onClick={handleEnhanceBio}
                  disabled={isEnhancing}
                  style={{ 
                    cursor: isEnhancing ? 'wait' : 'pointer', 
                    opacity: (!personalInfo.bio || isEnhancing) ? 0.6 : 1,
                    padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: 'var(--accent-gradient)', 
                    color: '#000', border: 'none', borderRadius: '4px', fontWeight: 'bold' 
                  }}
                >
                  {isEnhancing ? '✨ Enhancing...' : '✨ Enhance with AI'}
                </button>
              </div>
              <textarea 
                name="bio" value={personalInfo.bio} onChange={handlePersonalChange} rows={4}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
                placeholder="A short description about you..."
              />
            </div>
          </div>
        </div>

        {/* Dynamic Sections */}
        <ExperienceForm />
        <InternshipsForm />
        <ProjectsForm />
        <EducationForm />
        <CertificatesForm />
        <SkillsForm />

      </div>

      {/* Right Panel: Live Preview Canvas */}
      <div className="no-print" style={{ width: '55%', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--bg-gradient)', overflowY: 'auto' }}>
        
        <div style={{ width: '100%', maxWidth: '850px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ color: 'var(--text-secondary)' }}>Live Document Preview</div>
          <button 
            className="btn btn-primary" 
            onClick={handlePrint}
            style={{ fontWeight: 'bold' }}
          >
            Download PDF
          </button>
        </div>

        {/* A4 Canvas */}
        <div 
          ref={componentRef}
          className="print-document"
          style={{ 
            background: '#ffffff', color: '#1a1a1a', 
            width: '100%', maxWidth: '850px', minHeight: '1100px', 
            padding: '4rem', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', 
            fontFamily: "'Inter', 'Helvetica', sans-serif"
          }}
        >
          
          {/* Header */}
          <header style={{ borderBottom: '2px solid #e5e7eb', paddingBottom: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 0.5rem 0', color: '#111827', textTransform: 'uppercase' }}>
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <div style={{ color: '#4b5563', fontSize: '1rem', margin: 0, display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span>{personalInfo.email || 'your.email@example.com'}</span>
              {personalInfo.phone && <span>• {personalInfo.phone}</span>}
              {personalInfo.linkedin && (
                <span>• <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" style={{ color: '#3b82f6', textDecoration: 'none' }}>LinkedIn</a></span>
              )}
              {personalInfo.github && (
                <span>• <a href={personalInfo.github} target="_blank" rel="noreferrer" style={{ color: '#3b82f6', textDecoration: 'none' }}>GitHub</a></span>
              )}
            </div>
          </header>

          {/* Bio */}
          {personalInfo.bio && (
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ color: '#374151', lineHeight: '1.6', fontSize: '1rem' }}>{personalInfo.bio}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#000', borderBottom: '1px solid #000', paddingBottom: '0.3rem', marginBottom: '1rem', letterSpacing: '1px' }}>
                Professional Experience
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {experience.map(job => (
                  <div key={job.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.2rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, color: '#111827' }}>{job.role || 'Role Title'}</h3>
                      <span style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: '600' }}>
                        {job.startDate} {job.startDate && job.endDate && '–'} {job.endDate}
                      </span>
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem', fontStyle: 'italic' }}>
                      {job.company || 'Company Name'}
                    </div>
                    {job.description && (
                      <p style={{ fontSize: '0.95rem', color: '#374151', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-line' }}>{job.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Internships */}
          {internships.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#000', borderBottom: '1px solid #000', paddingBottom: '0.3rem', marginBottom: '1rem', letterSpacing: '1px' }}>
                Internships
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {internships.map(job => (
                  <div key={job.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.2rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, color: '#111827' }}>{job.role || 'Intern Role'}</h3>
                      <span style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: '600' }}>
                        {job.startDate} {job.startDate && job.endDate && '–'} {job.endDate}
                      </span>
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem', fontStyle: 'italic' }}>
                      {job.company || 'Company Name'}
                    </div>
                    {job.description && (
                      <p style={{ fontSize: '0.95rem', color: '#374151', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-line' }}>{job.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#000', borderBottom: '1px solid #000', paddingBottom: '0.3rem', marginBottom: '1rem', letterSpacing: '1px' }}>
                Projects
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {projects.map(project => (
                  <div key={project.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.2rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, color: '#111827' }}>{project.name || 'Project Name'}</h3>
                      <span style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: '600' }}>
                        {project.startDate} {project.startDate && project.endDate && '–'} {project.endDate}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '500', color: '#3b82f6', marginBottom: '0.5rem' }}>
                      {project.techStack && `Tech Stack: ${project.techStack}`}
                    </div>
                    {project.description && (
                      <p style={{ fontSize: '0.95rem', color: '#374151', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-line' }}>{project.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
             <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#000', borderBottom: '1px solid #000', paddingBottom: '0.3rem', marginBottom: '1rem', letterSpacing: '1px' }}>
                Education
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {education.map(edu => (
                  <div key={edu.id}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.2rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, color: '#111827' }}>{edu.school || 'University Name'}</h3>
                      <span style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: '600' }}>
                        {edu.startDate} {edu.startDate && edu.endDate && '–'} {edu.endDate}
                      </span>
                    </div>
                    <div style={{ fontSize: '1rem', color: '#374151' }}>{edu.degree || 'Degree Program'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          {certificates.length > 0 && (
             <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#000', borderBottom: '1px solid #000', paddingBottom: '0.3rem', marginBottom: '1rem', letterSpacing: '1px' }}>
                Certifications
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {certificates.map(cert => (
                  <div key={cert.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div>
                       <h3 style={{ fontSize: '1rem', fontWeight: '700', margin: 0, color: '#111827' }}>{cert.name || 'Certificate Name'}</h3>
                       <div style={{ fontSize: '0.95rem', color: '#374151' }}>{cert.issuer || 'Issuing Organization'}</div>
                     </div>
                     <span style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: '600' }}>{cert.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
             <div>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#000', borderBottom: '1px solid #000', paddingBottom: '0.3rem', marginBottom: '1rem', letterSpacing: '1px' }}>
                Skills
              </h2>
              <div style={{ fontSize: '1rem', color: '#374151', lineHeight: '1.6' }}>
                {skills.join(' • ')}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
