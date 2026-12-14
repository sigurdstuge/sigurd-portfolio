import { Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import "../styles/Footer.css"

const Footer = () => {
	return(
		<footer className="footer">
			<div className="footer-links">
		<a href="mailto: sigurd.stuge@gmail.com"> <Mail size={24}/> </a>
		<a href="https://github.com/sigurdstuge"><FaGithub size={24} /> </a>
		
		<a href="http://www.linkedin.com/in/sigurd-stuge"><FaLinkedin size={24} /> </a>
			</div>

			<div className="footer-copyright">
				<p>©{new Date().getFullYear()} Sigurd Stuge</p>
			</div>
		</footer>
	)
}

export default Footer