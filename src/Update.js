import {useState} from "react";

function Update () {
	const [id, setId] = useState("");
	const [designation, setDesignation] = useState("");
	
	const handleUpdate = async () => {
		const res = await fetch(`http://localhost:5000/update/${id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json"},
			body: JSON.stringify({Designation: designation})
		});
	const msg = res.text();
	alert(msg);
	};
	
	return (
		<div>
		<h2>Update Employee</h2>
		<input placeholder="EmployeeID" onChange={(e) => setId(e.target.value)} />
		<input placeholder="New Designation" onChange={(e) => setDesignation(e.target.value)} />
		<button onClick={handleUpdate}>Update</button>
		</div>
	);
}

export default Update;