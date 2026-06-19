type SearchInputProps = {

    search: string;
    onSearchChange: (value: string) => void;

};

export default function SearchInput({ search, onSearchChange }: SearchInputProps) {

    return (

        <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by company or position"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
        />
        
    );

}