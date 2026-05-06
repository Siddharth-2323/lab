import { useState } from "react";

function Add() {
  const [data, setData] = useState({
    EmployeeName: "",
    EmployeeID: "",
    Designation: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    alert("Employee Added");
  };

  return (
    <div>
      <h2>Add Employee</h2>
      {Object.keys(data).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key}
          onChange={handleChange}
        />
      ))}
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default Add;