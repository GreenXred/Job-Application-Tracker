import { useState } from "react";

export default function ApplicationForm({ onAdd }) {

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

        const newApplication = {
            id: Date.now(),
            ...formData
        }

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

            <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="Position"
            />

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

            <button type="submit">Add application</button>

        </form>



    );
}