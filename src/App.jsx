
import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  function addStudent() {
    if (name === "") {
      alert("Enter student name");
      return;
    }

    setStudents([...students, name]);
    setName("");
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <input
        type="text"
        placeholder="Enter Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <h2>Student List</h2>

      {students.map((student, index) => (
        <p key={index}>{index + 1}. {student}</p>
      ))}
    </div>
  );
}

export default App;
