import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>

      <div className="skills-cards">
        <div className="skill-card">
          <h3>Frontend</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <ul>
            <li>Node.js</li>
            <li>Express (Basic)</li>
            <li>MongoDB</li>
            <li>SQL</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <ul>
            <li>Git & GitHub</li>
            <li>VS Code</li>
            <li>Vite</li>
            <li>Basic DSA</li>
          </ul>
        </div>
      </div>
    </section>
  );
}




const skillsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
  gap: '15px',
  marginTop: '30px',
  listStyle: 'none',
  padding: 0
}

export default Skills
