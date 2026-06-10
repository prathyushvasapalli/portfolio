require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const GITHUB_USERNAME = 'prathyushvasapalli';

const syncGithubProjects = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio');
    console.log('MongoDB Connected for GitHub Sync');

    // Fetch from GitHub API using native fetch
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`);
    
    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}: ${response.statusText}`);
    }

    const repos = await response.json();

    // Clear existing demo projects if needed, or we can just delete all
    await Project.deleteMany();
    console.log('Cleared existing projects');

    const newProjects = repos.map(repo => {
      // Format the title: replace dashes/underscores with spaces and capitalize
      const formattedTitle = repo.name
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, char => char.toUpperCase());

      const technologies = [];
      if (repo.language) {
        technologies.push(repo.language);
      }

      return {
        title: formattedTitle,
        description: repo.description || 'A project developed and maintained on GitHub.',
        projectUrl: repo.homepage || '',
        githubUrl: repo.html_url,
        technologies: technologies,
        createdAt: new Date(repo.updated_at)
      };
    });

    if (newProjects.length > 0) {
      await Project.insertMany(newProjects);
      console.log(`Successfully imported ${newProjects.length} projects from GitHub!`);
    } else {
      console.log('No public repositories found for this user.');
    }

    process.exit(0);
  } catch (err) {
    console.error('GitHub Sync Error:', err);
    process.exit(1);
  }
};

syncGithubProjects();
