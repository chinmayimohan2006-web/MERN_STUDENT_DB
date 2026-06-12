import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [usn, setUsn] = useState("");
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [sem, setSem] = useState("");
  const [age, setAge] = useState("");
  const [year, setYear] = useState("");

  const [students, setStudents] = useState([]);

  const addStudent = async () => {

    await axios.post(
      "http://localhost:5000/addStudent",
      {
        usn,
        name,
        branch,
        sem,
        age,
        year
      }
    );

    fetchStudents();

    setUsn("");
    setName("");
    setBranch("");
    setSem("");
    setAge("");
    setYear("");
  };

  const fetchStudents = async () => {

    const res = await axios.get(
      "http://localhost:5000/students"
    );

    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (

    <div
      style={{
        padding: "30px",
        fontFamily: "Arial"
      }}
    >

      <h1>
        Student Management System
      </h1>

      <input
        type="text"
        placeholder="USN"
        value={usn}
        onChange={(e) =>
          setUsn(e.target.value)
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Branch"
        value={branch}
        onChange={(e) =>
          setBranch(e.target.value)
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Semester"
        value={sem}
        onChange={(e) =>
          setSem(e.target.value)
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) =>
          setAge(e.target.value)
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Year of Admission"
        value={year}
        onChange={(e) =>
          setYear(e.target.value)
        }
      />

      <br /><br />

      <button onClick={addStudent}>
        Add Student
      </button>

      <hr />

      <h2>
        Student List
      </h2>

      {
        students.map((s) => (

          <div
            key={s._id}
            style={{
              border: "1px solid black",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px"
            }}
          >

            <p><b>USN:</b> {s.usn}</p>

            <p><b>Name:</b> {s.name}</p>

            <p><b>Branch:</b> {s.branch}</p>

            <p><b>Semester:</b> {s.sem}</p>

            <p><b>Age:</b> {s.age}</p>

            <p><b>Year:</b> {s.year}</p>

          </div>

        ))
      }

    </div>

  );
}

export default App;