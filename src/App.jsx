import { useState, useEffect } from "react";
import ApplicationCard from "./components/ApplicationCard";
import ApplicationForm from "./components/ApplicationForm";
import StatusFilter from "./components/StatusFilter";
import SearchInput from "./components/SearchInput";
import ApplicationStats from "./components/ApplicationStats";
import SortSelect from "./components/SortSelect";

const initialApplications = [

    {
        id: 1,
        createdAt: "2026-06-18T10:00:00.000Z",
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
        createdAt: "2026-06-19T10:00:00.000Z",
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
        createdAt: "2026-06-20T10:00:00.000Z",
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
    const [sortBy, setSortBy] = useState("newest");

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

    const sortedApplications = [...filteredApplications].sort((a, b) => {

        if (sortBy === "newest") {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }

        if (sortBy === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }

        if (sortBy === "company") {
            return a.company.localeCompare(b.company);
        }

        return 0;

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

    function clearRejected() {

        setApplications(
            applications.filter((application) => application.status !== "rejected")
        );

    }

    const hasRejected = applications.some((application) => application.status === "rejected");

    return (

        <div>

            <h1>Job Application Tracker</h1>

            <ApplicationStats applications={applications} />

            <button onClick={clearRejected} disabled={!hasRejected}>
                Clear rejected
            </button>

            <ApplicationForm onAdd={addApplication} />

            <StatusFilter
                statusFilter={statusFilter}
                onChangeStatus={setStatusFilter}
            />

            <SearchInput
                search={search}
                onSearchChange={setSearch}
            />

            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
            >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="company">Company A-Z</option>
            </select>

            {sortedApplications.length === 0 ? (
                <p>No applications found</p>
            ) : (
                sortedApplications.map((application) => (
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
