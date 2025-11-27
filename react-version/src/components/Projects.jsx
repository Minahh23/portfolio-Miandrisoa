export default function Projects() {
  const projects = [
    { title: 'Project One', desc: 'Short description of the project and technologies used.' },
    { title: 'Project Two', desc: 'Short description of the project and technologies used.' },
    { title: 'Project Three', desc: 'Short description of the project and technologies used.' },
  ];

  return (
    <section id="projects" className="container projects">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((project, i) => (
          <article key={i} className="card">
            <div className="card-media" aria-hidden="true"></div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <p><a className="link" href="#">View project</a></p>
          </article>
        ))}
      </div>
    </section>
  );
}
