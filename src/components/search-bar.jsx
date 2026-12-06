import { useState } from "react"


function SearchBar ({onSearch}) {

    const [search, setSearch] = useState("")
    const handleSearch = (event) => {
        setSearch(event.target.value)
        onSearch(event.target.value)
    }

    return <div className="searchBar">
    <label> Search </label>
    <input type="text" value={search} onChange={handleSearch} />
    </div>
}

export default SearchBar