export default function SearchInput({ search, onSearchChange }) {

    return (
        <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by company or position"
        />
    );
    
}