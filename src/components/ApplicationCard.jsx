import { useState } from "react";

export default function ApplicationCard({ application, onDelete, onUpdate }) {

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(application);

    function handleChange(e) {

        const { name, value } = e.target

        setEditData({
            ...editData,
            [name]: value
        })

    };

    function handleSave() {

        onUpdate(editData)
        setIsEditing(false)

    }

    if (isEditing) {

        return (
            <div>
                <input
                    name="company"
                    value={editData.company}
                    onChange={handleChange}
                    placeholder="Company"
                />

                <input
                    name="position"
                    value={editData.position}
                    onChange={handleChange}
                    placeholder="Position"
                />

                <select
                    name="status"
                    value={editData.status}
                    onChange={handleChange}
                >
                    <option value="applied">Applied</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                </select>

                <input
                    name="salary"
                    value={editData.salary}
                    onChange={handleChange}
                    placeholder="Salary"
                />

                <input
                    name="location"
                    value={editData.location}
                    onChange={handleChange}
                    placeholder="Location"
                />

                <input
                    name="link"
                    value={editData.link}
                    onChange={handleChange}
                    placeholder="Vacancy link"
                />

                <textarea
                    name="notes"
                    value={editData.notes}
                    onChange={handleChange}
                    placeholder="Notes"
                />

                <button onClick={handleSave}>
                    Save
                </button>

                <button
                    onClick={() => {
                        setEditData(application);
                        setIsEditing(false);
                    }}
                >
                    Cancel
                </button>
            </div>
        );

    }

    return (

        <div>
            <h2>{application.position}</h2>
            <p>Company: {application.company}</p>
            <p>Status: {application.status}</p>
            <p>Salary: {application.salary}</p>
            <p>Location: {application.location}</p>
            <p>Note: {application.notes}</p>

            <a href={application.link} target="_blank" rel="noreferrer">
                Open vacancy
            </a>

            <button onClick={() => setIsEditing(true)}>
                Edit
            </button>

            <button onClick={() => onDelete(application.id)}>
                Delete
            </button>
        </div>

    );

}