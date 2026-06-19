export default function ApplicationStats({ applications }) {

    const total = applications.length;

    const applied = applications.filter((application) => {
        return application.status === "applied";
    }).length;

    const interview = applications.filter((application) => {
        return application.status === "interview";
    }).length;

    const offer = applications.filter((application) => {
        return application.status === "offer";
    }).length;

    const rejected = applications.filter((application) => {
        return application.status === "rejected";
    }).length;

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