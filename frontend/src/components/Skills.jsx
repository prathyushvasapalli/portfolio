import React from 'react';

const Skills = () => {
  const skills = [
    { category: 'Frontend', items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'RESTful APIs', 'Python', 'Django'] },
    { category: 'Database', items: ['MongoDB', 'PostgreSQL', 'MySQL'] },
    { category: 'Tools & DevOps', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Heroku'] },
  ];

  return (
    <section id="skills" style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}>
      <div className="container">
        <h2>My Skills</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {skills.map((skillSet, index) => (
            <div key={index} className="glass-card">
              <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>{skillSet.category}</h3>
              <ul style={{ listStyle: 'none' }}>
                {skillSet.items.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--accent-color)' }}>▹</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
