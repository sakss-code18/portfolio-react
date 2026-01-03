import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-cards">
        <div className="project-card">
          <h3>My Portfolio Website</h3>
          <p>
            A very basic Personal portfolio built using HTML, CSS and JavaScript.
          </p>
          <div className="project-links">
            <a href="#" target="_blank">Live</a>
            <a href="#" target="_blank">GitHub</a>
          </div>
        </div>

        <div className="project-card">
          <h3>Updated Portfolio Website</h3>
          <p>
            Responsive personal portfolio built using React & Vite. 
            Showcasing my skills by renewing my website using React.
          </p>
          <div className="project-links">
            <a href="#">Live</a>
            <a href="#">GitHub</a>
          </div>
        </div>

        <div className="project-card">
          <h3>Login System</h3>
          <p>Basic login & signup UI with validation.
            Login & signup system using React (UI ready). Backend integration
            coming soon.
          </p>
          <span className="project-btn disabled">In Progress</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;


