export default function ApplicationStats({ applications }) {

    const total = applications.length;

    const applied = applications.filter((application) => application.status === "applied").length;
    const interview = applications.filter((application) => application.status === "interview").length;
    const offer = applications.filter((application) => application.status === "offer").length;
    const rejected = applications.filter((application) => application.status === "rejected").length;

    return (

        <div>
            <p>Total: {total}</p>
            <p>Applied: {applied}</p>
            <p>Interview: {interview}</p>
            <p>Offer: {offer}</p>
            <p>Rejected: {rejected}</p>
        </div>
    );
    
}