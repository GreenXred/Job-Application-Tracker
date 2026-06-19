import { useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";

import type { ApplicationStatus, JobApplication } from "../types/application";
import { APPLICATION_STATUSES } from "../constants/statuses";

type ApplicationFormProps = {

    onAdd: (application: JobApplication) => void;

};

type ApplicationFormData = {

    company: string;
    position: string;
    status: ApplicationStatus;
    salary: string;
    location: string;
    link: string;
    notes: string;

};

type FormErrors = {

    company?: string;
    position?: string;

};

export default function ApplicationForm({ onAdd }: ApplicationFormProps) {

    const [errors, setErrors] = useState<FormErrors>({});

    const [formData, setFormData] = useState<ApplicationFormData>({

        company: "",
        position: "",
        status: "applied",
        salary: "",
        location: "",
        link: "",
        notes: ""

    });

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {

        const { name, value } = e.target;

        setFormData({

            ...formData,
            [name]: value

        });

    }

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {

        e.preventDefault();

        const newErrors: FormErrors = {};

        if (formData.company.trim() === "") {

            newErrors.company = "Company is required";

        }

        if (formData.position.trim() === "") {

            newErrors.position = "Position is required";

        }

        if (Object.keys(newErrors).length > 0) {

            setErrors(newErrors);
            return;

        }

        setErrors({});

        const newApplication: JobApplication = {

            id: Date.now(),
            createdAt: new Date().toISOString(),
            ...formData

        };

        onAdd(newApplication);

        setFormData({

            company: "",
            position: "",
            status: "applied",
            salary: "",
            location: "",
            link: "",
            notes: ""

        });

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Company
                </label>
                <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                />
                {errors.company && (
                    <p className="mt-1 text-sm text-red-600">{errors.company}</p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Position
                </label>
                <input
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    placeholder="Position"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                />
                {errors.position && (
                    <p className="mt-1 text-sm text-red-600">{errors.position}</p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Status
                </label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                >
                    {APPLICATION_STATUSES.map((status) => (
                        <option key={status.value} value={status.value}>
                            {status.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <input
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Salary"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                />

                <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Location"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
                />
            </div>

            <input
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="Vacancy link"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
            />

            <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Notes"
                rows={3}
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
            />

            <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
            >
                Add application
            </button>
        </form>
    );

}