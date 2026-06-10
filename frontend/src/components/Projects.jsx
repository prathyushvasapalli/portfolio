import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Projects = ({ limit }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects');
        let data = response.data;
        if (limit) {
          data = data.slice(0, limit);
        }
        setProjects(data);
      } catch (err) {
        // If backend isn't running yet, fallback to dummy data
        console.warn('Backend not reachable, using dummy data', err);
        setProjects([
          {
            _id: '1',
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform with cart and checkout functionality.',
            technologies: ['React', 'Node.js', 'MongoDB'],
            projectUrl: '#',
            githubUrl: '#'
          },
          {
            _id: '2',
            title: 'Task Management App',
            description: 'A collaborative task management application with real-time updates.',
            technologies: ['React', 'Express', 'Socket.io'],
            projectUrl: '#',
            githubUrl: '#'
          },
          {
            _id: '3',
            title: 'Weather Dashboard',
            description: 'A beautiful weather dashboard with location-based forecasting.',
            technologies: ['JavaScript', 'HTML/CSS', 'OpenWeather API'],
            projectUrl: '#',
            githubUrl: '#'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [limit]);

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '5rem 0' }}>Loading projects...</div>;

  return (
    <section id="projects">
      <div className="container">
        <h2>{limit ? 'Featured Projects' : 'All Projects'}</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project._id} className="glass-card">
              {project.imageUrl ? (
                <img src={project.imageUrl} alt={project.title} className="project-image" />
              ) : (
                <img src={`https://placehold.co/600x400/1e293b/3b82f6?text=${project.title.split(' ').join('+')}`} alt={project.title} className="project-image" />
              )}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>GitHub</a>}
                {project.projectUrl && <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Live Demo</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
