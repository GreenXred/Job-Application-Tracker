import type { JobApplication } from "../types/application";

type ApplicationStatsProps = {

    applications: JobApplication[];

};

export default function ApplicationStats({ applications }: ApplicationStatsProps) {

    const total = applications.length;

    const applied = applications.filter((application) => application.status === "applied").length;

    const interview = applications.filter((application) => application.status === "interview").length;

    const offer = applications.filter((application) => application.status === "offer").length;

    const rejected = applications.filter((application) => application.status === "rejected").length;

    return (

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Total</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{total}</p>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-sm text-blue-600">Applied</p>
                <p className="mt-1 text-2xl font-bold text-blue-700">{applied}</p>
            </div>

            <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                <p className="text-sm text-amber-600">Interview</p>
                <p className="mt-1 text-2xl font-bold text-amber-700">{interview}</p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="text-sm text-emerald-600">Offer</p>
                <p className="mt-1 text-2xl font-bold text-emerald-700">{offer}</p>
            </div>

            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <p className="text-sm text-red-600">Rejected</p>
                <p className="mt-1 text-2xl font-bold text-red-700">{rejected}</p>
            </div>
        </div>
        
    );

}