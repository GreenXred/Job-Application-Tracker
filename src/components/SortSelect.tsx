type SortBy = "newest" | "oldest" | "company";

type SortSelectProps = {

    sortBy: SortBy;
    onSortChange: (value: SortBy) => void;

};

export default function SortSelect({ sortBy, onSortChange }: SortSelectProps) {

    return (

        <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortBy)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
        >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="company">Company A-Z</option>
        </select>
        
    );

}