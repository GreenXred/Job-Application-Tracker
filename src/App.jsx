import { useState, useEffect } from "react";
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

    const [applications, setApplications] = useState(() => {

        const savedApplication = localStorage.getItem("applications")

        if (savedApplication) {
            return JSON.parse(savedApplication)
        }

        return initialApplications;

    })
    const [statusFilter, setStatusFilter] = useState("all");
    const [search, setSearch] = useState("");

    useEffect(() => {

        localStorage.setItem("applications", JSON.stringify(applications));

    }, [applications]);

    const searchQuery = search.toLowerCase();

    const filteredApplications = applications.filter((application) => {


        const matchesStatus =
            statusFilter === "all" || application.status === statusFilter;

        const matchesSearch =
            application.company.toLowerCase().includes(searchQuery)
            ||
            application.position.toLowerCase().includes(searchQuery);

        return matchesStatus && matchesSearch;

    });

    function deleteApplication(id) {

        setApplications(applications.filter((application) => application.id !== id))

    };

    function addApplication(newApplication) {

        setApplications([...applications, newApplication])

    };

    function updateApplication(updatedApplication) {

        setApplications(
            applications.map((application) => {
                if (application.id === updatedApplication.id) {
                    return updatedApplication
                }
                return application
            })
        )

    };

    return (

        <div>

            <h1>Job Application Tracker</h1>

            <ApplicationForm onAdd={addApplication} />

            <div>
                <button onClick={() => setStatusFilter("all")}>All</button>
                <button onClick={() => setStatusFilter("applied")}>Applied</button>
                <button onClick={() => setStatusFilter("interview")}>Interview</button>
                <button onClick={() => setStatusFilter("offer")}>Offer</button>
                <button onClick={() => setStatusFilter("rejected")}>Rejected</button>
            </div>

            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by company or position"
            />

            <p>Current filter: {statusFilter}</p>

            {filteredApplications.length === 0 ? (
                <p>No applications found</p>
            ) : (
                filteredApplications.map((application) => (
                    <ApplicationCard
                        key={application.id}
                        application={application}
                        onDelete={deleteApplication}
                        onUpdate={updateApplication}
                    />
                ))
            )}

        </div>

    );
}
