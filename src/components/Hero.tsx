import "../styles/Hero.css"
import { Link } from "react-router-dom"

const Hero = () => {
	return(
		<section className="hero">
	 <div className="hero-content">
	 <h1 className="gradient-heading">Sigurd Stuge</h1>
	 <h2 className="hero-title">Frontend and mobile developer</h2>
    {/* <p >
		Recent graduate developer seeking employment. I have one year of practical programming experience with a focus on frontend development from Kristiania Vocational College, and I hold a three-year bachelor’s degree in Information Technology from Kristiania University College.
	</p> */}

	<p className="hero-description">
		I'm a recent Information Technology graduate with a passion for frontend and mobile development. I hold a bachelor's degree from Kristiania University College and have one year of practical programming experience from Kristiania Vocational College. I enjoy building modern, intuitive and user-friendly applications.
	</p>
	 <div >
		<Link  to="/projects" className="hero-button">
		My projects
		</Link>
	 </div>
  </div>


	</section>
	)

}

export default Hero