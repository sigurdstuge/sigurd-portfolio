import { skills } from "../data/Skills"
import "../styles/About.css"

const About = () => {
	return(
		<section className="about">
			<h2 className="about-heading">technologies and skills</h2>
			<p className="about-description">My interests, motivation and journey as a developer.</p>
			<ul className="skills-list">
				{skills.map((skill) => (
					<li key={skill}>{skill}</li>
				))}
			
			</ul>
		</section>
	)
}

export default About