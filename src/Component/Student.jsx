import { useState, useEffect } from "react";

function Student() {
  const [students, setStudent] = useState([]);
  const [naam, setNaam] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=10&nat=in")
      .then((res) => res.json())
      .then((data) => {

        const list = data.results.map((s) => ({
          ...s,
          id: s.login.uuid,
          isPresent: false,
        }))
        setStudent(list)
      })
  }, []);

  // P ya A dabane par attendance set karne ke liye
  function MarkAttendance(id, value) {
    const update = students.map((s) => {
      if (s.login.uuid === id) {
        return { ...s, isPresent: value };
      } else {
        return s;
      }
    })
    setStudent(update)
  }

  // status ka text dikhane ke liye
  function getStatus(s) {
    if (s.isPresent === true) {
      return "Present";
    } else {
      return "Absent";
    }
  }

  //new student add karne l liye 
  function addStudent(newName, newEmail) {
    if (!newName.trim()) return;

    let finalEmail = "";
    if (newEmail) {
      finalEmail = newEmail.trim();
    } else {
      finalEmail = `${newName.trim().toLowerCase()}@school.com`;
    }

    const addStudentobj = {
      login: { uuid: Date.now().toString() },
      name: { first: newName.trim(), last: "" },
      email: finalEmail,
      isPresent: false,
    };

    setStudent([addStudentobj, ...students]);
  }

  const handleDelete = (id) => {
    setStudent(students.filter((s) => s.login.uuid !== id));
  };

  const editStudent = (id, newName) => {
    setStudent(
      students.map((s) => {
        if (s.login.uuid === id) {
          return { ...s, name: { ...s.name, first: newName.trim() } };
        } else {
          return s;
        }
      })
    );
  };

  const presentCount = students.filter((s) => s.isPresent === true).length;
  const absentCount = students.length - presentCount;


  // Add / Save button ka text
  let buttonText;
  if (editId) {
    buttonText = "Save";
  } else {
    buttonText = "Add";
  }

  const filteredStudents = students.filter((s) =>
    s.name.first.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ colorScheme: "dark"  }} >
      <h2 style={{background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",fontSize:"40px",fontWeight:"bold",fontStyle:"revert-layer",
      }} >Student Data ({students.length})</h2>
      <h3 style={{    background: "linear-gradient(135deg, #050811 0%, #000000 100%)",
}} className="mb-2 my-3 ">Present: {presentCount} | Absent: {absentCount}</h3>

      <input
        style={{ padding: "2px 12px", marginBottom: "6px", borderRadius: "16px", border: "1px solid gray", width: "75%", background: "#fffbeb", color: "black", outline: "none" }}
        placeholder=" Student Name "
        value={naam}
        onChange={(e) => setNaam(e.target.value)}

      />
      {/* Email Input aur Add Button ek hi line mein (Right side) */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "6px" }}>
        
        <input
          style={{ padding: "2px 12px", borderRadius: "16px", border: "1px solid gray", width: "75%", background: "#fffbeb", color: "black", outline: "none" }}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          style={{ padding: "4px 14px",marginLeft:"7vw", height: "40px", borderRadius: "16px", border: "1px solid gray", background: "green", color: "white", outline: "none", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }}
          onClick={() => {
            if (editId) {
              editStudent(editId, naam);
            } else {
              addStudent(naam, email);
            }
            setNaam("");
            setEmail("");
            setEditId(null);
          }}
        >
          {buttonText}
        </button>

      </div>
 

      <input
        style={{ padding: "2px 12px", marginBottom: "6px", borderRadius: "16px", border: "1px solid gray", width: "75%", background: "#fffbeb", color: "black", outline: "none" }}

        placeholder="🔍 Search student "
        value={search}
        onChange={((e) => setSearch(e.target.value))}
      />

      
      <table style={{ width: "100%", textAlign: "left", marginTop: "20px", borderCollapse: "collapse", overflowX: "auto", display: "block" }}>

        {filteredStudents.map((student) => (
          <tr key={student.login.uuid} style={{ borderBottom: "1px solid #374151" }}>
            <td style={{ padding: "12px" }}>{student.name.first} - {student.name.last}</td>
            <td style={{ padding: "12px" }}>{student.email}</td>
            <td style={{ padding: "12px" }}>{getStatus(student)}</td>


            <td style={{ padding: "12px", whiteSpace: "nowrap" }}>
              
              <button style={{ background: "#16a34a", color: "white", padding: "4px 10px", borderRadius: "4px", border: "none", fontWeight: "bold", marginRight: "5px", cursor: "pointer" }} onClick={() => MarkAttendance(student.login.uuid, true)}>P</button>


              <button style={{ background: "#4b5563", color: "white", padding: "4px 10px", borderRadius: "4px", border: "none", fontWeight: "bold", marginRight: "12px", cursor: "pointer" }} onClick={() => MarkAttendance(student.login.uuid, false)}>A</button>


              <button style={{ background: "#eab308", color: "black", padding: "4px 10px", borderRadius: "4px", border: "none", marginRight: "8px", cursor: "pointer" }} onClick={() => handleDelete(student.login.uuid)}>Delete</button>


              <button style={{ background: "#ef4444", color: "white", padding: "4px 10px", borderRadius: "4px", border: "none", cursor: "pointer" }} onClick={() => {
                setNaam(student.name.first)
                setEditId(student.login.uuid)
              }}>Edit</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default Student;