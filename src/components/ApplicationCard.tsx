import { useState } from "react";
import type { ChangeEvent } from "react";

import type { JobApplication } from "../types/application";
import { APPLICATION_STATUSES, STATUS_STYLES } from "../constants/statuses";


type ApplicationCardProps = {

    application: JobApplication;
    onDelete: (id: number) => void;
    onUpdate: (application: JobApplication) => void;

};

export default function ApplicationCard({ application, onDelete, onUpdate }: ApplicationCardProps) {

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState<JobApplication>(application);

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {

        const { name, value } = e.target;

        setEditData({
            ...editData,
            [name]: value
        });

    }

    function handleSave() {

        onUpdate(editData);
        setIsEditing(false);

    }

    function handleCancel() {

        setEditData(application);
        setIsEditing(false);

    }

    const statusClass = STATUS_STYLES[application.status];

    if (isEditing) {

        return (

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="grid gap-4">
                    <input
                        name="company"
                        value={editData.company}
                        onChange={handleChange}
                        placeholder="Company"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                    />

                    <input
                        name="position"
                        value={editData.position}
                        onChange={handleChange}
                        placeholder="Position"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                    />

                    <select
                        name="status"
                        value={editData.status}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                    >
                        {APPLICATION_STATUSES.map((status) => (
                            <option key={status.value} value={status.value}>
                                {status.label}
                            </option>
                        ))}
                    </select>

                    <div className="grid gap-4 md:grid-cols-2">
                        <input
                            name="salary"
                            value={editData.salary}
                            onChange={handleChange}
                            placeholder="Salary"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                        />

                        <input
                            name="location"
                            value={editData.location}
                            onChange={handleChange}
                            placeholder="Location"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                        />
                    </div>

                    <input
                        name="link"
                        value={editData.link}
                        onChange={handleChange}
                        placeholder="Vacancy link"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                    />

                    <textarea
                        name="notes"
                        value={editData.notes}
                        onChange={handleChange}
                        placeholder="Notes"
                        rows={3}
                        className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                    />
                </div>

                <div className="mt-4 flex gap-2">
                    <button
                        onClick={handleSave}
                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                    >
                        Save
                    </button>

                    <button
                        onClick={handleCancel}
                        className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                    >
                        Cancel
                    </button>
                </div>
            </div>

        );

    }

    return (

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                        {application.position}
                    </h2>

                    <p className="mt-1 text-slate-600">
                        {application.company}
                    </p>
                </div>

                <span className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${statusClass}`}>
                    {application.status}
                </span>
            </div>

            <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
                <p>
                    <span className="font-medium text-slate-800">Salary:</span>{" "}
                    {application.salary || "Not specified"}
                </p>

                <p>
                    <span className="font-medium text-slate-800">Location:</span>{" "}
                    {application.location || "Not specified"}
                </p>
            </div>

            {application.notes && (
                <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                    {application.notes}
                </p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
                {application.link && (
                    <a
                        href={application.link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                    >
                        Open vacancy
                    </a>
                )}

                <button
                    onClick={() => setIsEditing(true)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                >
                    Edit
                </button>

                <button
                    onClick={() => onDelete(application.id)}
                    className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                >
                    Delete
                </button>
            </div>
        </div>

    );

}