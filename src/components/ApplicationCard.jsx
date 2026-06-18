export default function ApplicationCard({ application, onDelete }) {

    return (

        <div>
            <h2>{application.position}</h2>
            <p>Company: {application.company}</p>
            <p>Status: {application.status}</p>
            <p>Salary: {application.salary}</p>
            <p>Location: {application.location}</p>
            <p>Note: {application.notes}</p>

            <a href={application.link} target="_blank" rel="noreferrer">
                Open vacancy
            </a>

            <button onClick={() => onDelete(application.id)}>
                Delete
            </button>
        </div>

    );

}