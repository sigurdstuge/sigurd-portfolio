import ProjectCard from "../components/ProjectCard"
import { projects } from "../data/Projects"
import "../styles/Card.css"

const Projects = () => {
	return (
		<section id="projects" className="project-section">
			<h2>Prosjekter</h2>

			<div className="projects-grid">
				  {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
			</div>
		</section>
	)
}

export default Projects