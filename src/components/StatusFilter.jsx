export default function StatusFilter({ statusFilter, onChangeStatus }) {

    const statuses = [

        { value: "all", label: "All" },
        { value: "applied", label: "Applied" },
        { value: "interview", label: "Interview" },
        { value: "offer", label: "Offer" },
        { value: "rejected", label: "Rejected" }

    ];

    return (

        <div className="flex flex-wrap gap-2">
            {statuses.map((status) => {
                const isActive = statusFilter === status.value;

                return (

                    <button
                        key={status.value}
                        onClick={() => onChangeStatus(status.value)}
                        className={
                            isActive
                                ? "rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white"
                                : "rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                        }
                    >
                        {status.label}
                    </button>

                );
            })}
        </div>

    );

}