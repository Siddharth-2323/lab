import {useState} from "react";

function Search () {
	const [id, setId] = useState("");
	const [result, setResult] = useState("")

	const handleSearch = async () => {
		const res = await fetch(`http://localhost:5000/search/${id}`);
		const data = await res.json().catch(() => null);

		if(!data || data === "Employee Not Found") {
			setResult("Employee Not Found");
		} else {
			setResult(JSON.stringify(data, null, 2));
		}
	};

	return (
		<div>
		<h2>Search Employee</h2>
		<input placeholder = "EmployeeID" onChange={(e) => setId(e.target.value)}/>
		<button onClick={handleSearch}>Search</button>
		<textarea value={result} readOnly/>
		</div>
	);
}

export default Search;