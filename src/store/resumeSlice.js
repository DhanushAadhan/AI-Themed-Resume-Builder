import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    bio: '',
  },
  experience: [],
  internships: [],
  projects: [],
  education: [],
  certificates: [],
  skills: [],
};

// Helper for generating IDs
const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2);

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    updatePersonalInfo: (state, action) => {
      state.personalInfo = { ...state.personalInfo, ...action.payload };
    },
    
    // Experience
    addExperience: (state) => {
      state.experience.push({ id: generateId(), company: '', role: '', startDate: '', endDate: '', description: '' });
    },
    updateExperience: (state, action) => {
      const { id, field, value } = action.payload;
      const job = state.experience.find(exp => exp.id === id);
      if (job) job[field] = value;
    },
    removeExperience: (state, action) => {
      state.experience = state.experience.filter(exp => exp.id !== action.payload);
    },

    // Internships
    addInternship: (state) => {
      state.internships.push({ id: generateId(), company: '', role: '', startDate: '', endDate: '', description: '' });
    },
    updateInternship: (state, action) => {
      const { id, field, value } = action.payload;
      const internship = state.internships.find(i => i.id === id);
      if (internship) internship[field] = value;
    },
    removeInternship: (state, action) => {
      state.internships = state.internships.filter(i => i.id !== action.payload);
    },

    // Projects
    addProject: (state) => {
      state.projects.push({ id: generateId(), name: '', techStack: '', startDate: '', endDate: '', description: '' });
    },
    updateProject: (state, action) => {
      const { id, field, value } = action.payload;
      const project = state.projects.find(p => p.id === id);
      if (project) project[field] = value;
    },
    removeProject: (state, action) => {
      state.projects = state.projects.filter(p => p.id !== action.payload);
    },

    // Education
    addEducation: (state) => {
      state.education.push({ id: generateId(), school: '', degree: '', startDate: '', endDate: '' });
    },
    updateEducation: (state, action) => {
      const { id, field, value } = action.payload;
      const edu = state.education.find(e => e.id === id);
      if (edu) edu[field] = value;
    },
    removeEducation: (state, action) => {
      state.education = state.education.filter(e => e.id !== action.payload);
    },

    // Certificates
    addCertificate: (state) => {
      state.certificates.push({ id: generateId(), name: '', issuer: '', date: '' });
    },
    updateCertificate: (state, action) => {
      const { id, field, value } = action.payload;
      const cert = state.certificates.find(c => c.id === id);
      if (cert) cert[field] = value;
    },
    removeCertificate: (state, action) => {
      state.certificates = state.certificates.filter(c => c.id !== action.payload);
    },

    // Skills
    addSkill: (state, action) => {
      const newSkill = action.payload.trim();
      if (newSkill !== '' && !state.skills.includes(newSkill)) {
         state.skills.push(newSkill);
      }
    },
    removeSkill: (state, action) => {
      state.skills = state.skills.filter(s => s !== action.payload);
    }
  },
});

export const { 
  updatePersonalInfo, 
  addExperience, updateExperience, removeExperience,
  addInternship, updateInternship, removeInternship,
  addProject, updateProject, removeProject,
  addEducation, updateEducation, removeEducation,
  addCertificate, updateCertificate, removeCertificate,
  addSkill, removeSkill
} = resumeSlice.actions;

export default resumeSlice.reducer;
