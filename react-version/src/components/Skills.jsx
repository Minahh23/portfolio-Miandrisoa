export default function Skills() {
  const skills = [
    'JavaScript / TypeScript',
    'React / Vue / Svelte',
    'Node.js / Express',
    'HTML / CSS / Accessibility',
    'Testing / CI',
  ];

  return (
    <section id="skills" className="container skills">
      <h2>Skills</h2>
      <ul className="skill-list">
        {skills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
