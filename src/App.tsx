import { useState, useEffect } from "react";

import ApplicationCard from "./components/ApplicationCard";
import ApplicationForm from "./components/ApplicationForm";
import StatusFilter from "./components/StatusFilter";
import SearchInput from "./components/SearchInput";
import ApplicationStats from "./components/ApplicationStats";
import SortSelect from "./components/SortSelect";
import { initialApplications } from "./data/initialApplications";

import type { JobApplication, ApplicationStatus } from "./types/application";

export default function App() {

    const [applications, setApplications] = useState<JobApplication[]>(() => {

        const savedApplication = localStorage.getItem("applications");

        if (savedApplication) {
            return JSON.parse(savedApplication) as JobApplication[];
        }

        return initialApplications;

    });

    const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "all">("all");
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState<"newest" | "oldest" | "company">("newest");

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

            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

        }

        if (sortBy === "oldest") {

            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

        }

        if (sortBy === "company") {

            return a.company.localeCompare(b.company);
            
        }

        return 0;

    });

    function deleteApplication(id: number) {

        setApplications(applications.filter((application) => application.id !== id));

    }

    function addApplication(newApplication: JobApplication) {

        setApplications([...applications, newApplication]);

    }

    function updateApplication(updatedApplication: JobApplication) {

        setApplications(
            applications.map((application) => {
                if (application.id === updatedApplication.id) {
                    return updatedApplication;
                }

                return application;
            })
        );

    }

    function clearRejected() {

        setApplications(
            applications.filter((application) => application.status !== "rejected")
        );

    }

    const hasRejected = applications.some((application) => application.status === "rejected");

    return (

        <div className="min-h-screen bg-slate-100 text-slate-900">
            <div className="mx-auto max-w-5xl px-4 py-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Job Application Tracker
                    </h1>
                    <p className="mt-2 text-slate-600">
                        Track your job applications, interviews, offers and rejections.
                    </p>
                </header>

                <ApplicationStats applications={applications} />

                <div className="mt-4">
                    <button
                        onClick={clearRejected}
                        disabled={!hasRejected}
                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Clear rejected
                    </button>
                </div>

                <div className="mt-6">
                    <ApplicationForm onAdd={addApplication} />
                </div>

                <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <StatusFilter
                        statusFilter={statusFilter}
                        onChangeStatus={setStatusFilter}
                    />

                    <SearchInput
                        search={search}
                        onSearchChange={setSearch}
                    />

                    <SortSelect
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                    />
                </div>

                <div className="mt-6 grid gap-4">
                    {sortedApplications.length === 0 ? (
                        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
                            No applications found
                        </p>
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
            </div>
        </div>
    );

}
