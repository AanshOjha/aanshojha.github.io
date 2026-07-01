// Website Content Storage
// Easily update the text, roles, links, and descriptions displayed on your website from this single file.

import { personalInfo } from './data.js';

// Re-export existing data (projects, skills, experience, etc.) so components can access everything from one place
export * from './data.js';

export const heroContent = {
  greeting: "Hey, I'm",
  name: personalInfo.name,
  profileImage: "/Aansh-Professional.png",
  rolePrefix: "I'm a",
  roles: [
    'Software Developer',
    'Python Developer',
    'AI/ML Engineer',
    'Tech Enthusiast',
    'Computer Science Student'
  ],
  description: "I build software that combines scalable engineering with AI. From intelligent applications and backend systems to cloud deployments and distributed architectures, I enjoy turning ideas into reliable, real-world products while continuously exploring modern technologies.",
  resumeUrl: "https://drive.google.com/file/d/1ZU7y5UcBsBnZNRbZVqRzrEnSHElG-hTL/view?usp=drive_link",
  buttons: {
    resume: "Download Resume",
    contact: "Get In Touch"
  }
};
