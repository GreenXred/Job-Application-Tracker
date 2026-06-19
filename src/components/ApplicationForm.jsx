import { useState } from "react";

export default function ApplicationForm({ onAdd }) {

    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        company: "",
        position: "",
        status: "applied",
        salary: "",
        location: "",
        link: "",
        notes: ""
    });

    function handleChange(e) {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        })

    };

    function handleSubmit(e) {

        e.preventDefault();

        const newErrors = {};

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

        const newApplication = {
            id: Date.now(),
            createdAt: new Date().toISOString(),
            ...formData
        };

        onAdd(newApplication)

        setFormData({
            company: "",
            position: "",
            status: "applied",
            salary: "",
            location: "",
            link: "",
            notes: ""
        })

    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company"
            />

            {errors.company && <p>{errors.company}</p>}

            <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="Position"
            />

            {errors.position && <p>{errors.position}</p>}

            <select
                name="status"
                value={formData.status}
                onChange={handleChange}
            >
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
            </select>

            <input
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="Salary"
            />

            <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location"
            />

            <input
                name="link"
                value={formData.link}
                onChange={handleChange}
                placeholder="Vacancy link"
            />

            <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Notes"
            />

            <button type="submit">Add application</button>

        </form>



    );
}