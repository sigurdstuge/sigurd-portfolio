import type {
	SchoolCard as SchoolCardType
} from "../types/Card"

interface schoolCardProps {
	school: SchoolCardType
}
import "../styles/Card.css"

const SchoolCard = ({school}: schoolCardProps) => {
	return(
<div >
	<article className="school-card">
	<h1>{school.name}</h1>
	<div className="school-details">
	<h4 className="school-studyProgram">{school.studyProgram}</h4>
	<h6>{school.year}</h6>
	</div>
	<p>{school.description}</p>
	</article>
</div>
	)

}
export default SchoolCard