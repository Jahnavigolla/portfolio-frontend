// src/components/Projects.jsx
import { useEffect, useState } from 'react';

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section style={{ padding: '2rem' }}>
      <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Projects</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        {projects.map(p => (
          <div key={p.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', background: '#f9f9f9' }}>
            <img src={p.imageUrl} alt={p.title} style={{ width: '100%', borderRadius: '8px' }} />
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            <p><strong>Tech:</strong> {p.technologies.join(', ')}</p>
            <a href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
}
