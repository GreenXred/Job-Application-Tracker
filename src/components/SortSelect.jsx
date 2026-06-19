export default function SortSelect({ sortBy, onSortChange }) {

    return (
        <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
        >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="company">Company A-Z</option>
        </select>
    );
    
}