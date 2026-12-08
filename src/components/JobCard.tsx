
import type {
	JobCard as JobCardType
} from "../types/Card"
import "../styles/Card.css"

interface JobCardProps {
	job: JobCardType
}
const JobCards = ({job}: JobCardProps) => {



	return(
		
			<article className="job-card">
			<h2>{job.companyName}</h2>
			<div className="job-details">
			<h5 className="job-workTitle">{job.workTitle}</h5>
			<h6 className="job-year">{job.year}</h6>
			</div>
			<p>{job.description}</p>
			
			</article>
		
	)
}

export default JobCards