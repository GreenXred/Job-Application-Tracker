export default function StatusFilter({ statusFilter, onChangeStatus }) {

    return (
        <div>
            <button onClick={() => onChangeStatus("all")}>
                {statusFilter === "all" ? "✓ All" : "All"}
            </button>

            <button onClick={() => onChangeStatus("applied")}>
                {statusFilter === "applied" ? "✓ Applied" : "Applied"}
            </button>

            <button onClick={() => onChangeStatus("interview")}>
                {statusFilter === "interview" ? "✓ Interview" : "Interview"}
            </button>

            <button onClick={() => onChangeStatus("offer")}>
                {statusFilter === "offer" ? "✓ Offer" : "Offer"}
            </button>

            <button onClick={() => onChangeStatus("rejected")}>
                {statusFilter === "rejected" ? "✓ Rejected" : "Rejected"}
            </button>
        </div>
    );
    
}