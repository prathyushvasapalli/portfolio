require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const seedProjects = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio');
    console.log('MongoDB Connected for seeding');

    // Clear existing
    await Project.deleteMany();
    console.log('Cleared existing projects');

    const demoProjects = [
      {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with cart and checkout functionality.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
        projectUrl: '#',
        githubUrl: '#',
      },
      {
        title: 'Task Management App',
        description: 'A collaborative task management application with real-time updates and notifications.',
        technologies: ['React', 'Express', 'Socket.io', 'Tailwind'],
        projectUrl: '#',
        githubUrl: '#',
      },
      {
        title: 'Weather Dashboard',
        description: 'A beautiful weather dashboard with location-based forecasting and interactive maps.',
        technologies: ['JavaScript', 'HTML/CSS', 'OpenWeather API'],
        projectUrl: '#',
        githubUrl: '#',
      }
    ];

    await Project.insertMany(demoProjects);
    console.log('Demo projects added successfully!');
    
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedProjects();
