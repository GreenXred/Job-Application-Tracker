import { useState } from "react";
import ApplicationCard from "./components/ApplicationCard";
import ApplicationForm from "./components/ApplicationForm";

const initialApplications = [

    {
        id: 1,
        company: "Yandex",
        position: "Frontend Developer",
        status: "applied",
        salary: "2000-3000$",
        location: "Remote",
        link: "https://example.com",
        notes: "Sent CV"
    },
    {
        id: 2,
        company: "Avito",
        position: "Junior React Developer",
        status: "interview",
        salary: "1500-2500$",
        location: "Moscow",
        link: "https://example.com",
        notes: "HR interview scheduled"
    },
    {
        id: 3,
        company: "Tinkoff",
        position: "Frontend Engineer",
        status: "rejected",
        salary: "2500-3500$",
        location: "Hybrid",
        link: "https://example.com",
        notes: "Rejected after test task"
    }

];

export default function App() {

    const [applications, setApplications] = useState(initialApplications);

    function deleteApplication(id) {

        setApplications(applications.filter((application) => application.id !== id))

    };

    function addApplication(newApplication) {

        setApplications([...applications, newApplication])

    };

    return (

        <div>

            <h1>Job Application Tracker</h1>

            <ApplicationForm onAdd={addApplication} />

            {applications.map((application) => (
                
                <ApplicationCard
                    key={application.id}
                    application={application}
                    onDelete={deleteApplication}
                />
            ))}

        </div>

    );
}
