	import type {
	ProjectCard as ProjectCardType
} from "../types/Card"


import "../styles/Card.css"

interface ProjectCardProps {
	project: ProjectCardType
}

const ProjectCard = ({project}: ProjectCardProps) => {

	return(
		<article className="project-card">
			<h1>{project.name}</h1>
			<div className="card-tags">
			   {project.tags.map((tag) => (
          <span key={tag} className="card-tag">
            {tag}
          </span>
        ))}
			</div>
			<p className="project-description"> {project.description}</p>
			<a href={project.href} className="project-href">les mer</a>
		</article>
	)
}

export default ProjectCard