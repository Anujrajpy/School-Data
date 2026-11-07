import { useState } from "react";

function StaffList() {
  const principal = { name: "Suchi Sharma", qualification: "M.Ed", experience: "20 Year", };
  const [staff, setStaff] = useState([
    { id: 1, name: "Amit Tiyagi", subject: "Maths" },
    { id: 2, name: "Neha Singh", subject: "Hindi" },
    { id: 3, name: "Raj Sir", subject: "Biology" },
  ]);

  const [name, setName] = useState("")
  const [add, setAdd] = useState("")
  const [subject, setSubject] = useState("")
  const [edit, setEdit] = useState(null)
  const [searchText, setSearchText] = useState("");

  function handleAdd() {
    if (!add.trim()) return;
    const newTeacher = {
      id: Date.now(),
      name: add.trim(),
      subject: subject.trim(),
    };
    setStaff([newTeacher, ...staff]);
    setAdd("");
    setSubject("");
  }

  function handleEdit() {
    if (!edit) return;
    const newList = staff.map((e) => {
      if (e.id === edit) {
        return { id: e.id, name: add.trim(), subject: subject.trim() }
      } return e
    })
    setStaff(newList);
    setAdd("");
    setSubject("");
    setEdit(null);

  }

  const handleDelete = (id) => {
    setStaff(staff.filter((e) => e.id !== id))
  }

  const filterdStaff = staff.filter((t) =>
    t.name.toLowerCase().includes(searchText.toLowerCase(
    )))

  return (
    <div className="bg-gray-900">

      <div style={{ background: "", border: "10px solid #374151", borderRadius: "12px", padding: "16px 20px", marginBottom: "24px" }}>

        <h1 style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", fontSize: "40px", fontWeight: "bold", color: "", margin: "0 0 8px 0",marginLeft:"30px", }}>
         👑 Principal: {principal.name}
        </h1>

        <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", display: "flex", gap: "20px", fontSize: "16px", color: "#d1d5db",marginLeft:"40px", }}>

          <p style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", margin: "0" }}>Qualification:
            
             <span style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", color: "#ffffff", fontWeight: "bold" }}>{principal.qualification}</span>
             
             </p>

          <p style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", margin: "0" }}>Experience: <span style={{ color: "#ffffff", fontWeight: "bold" }}>{principal.experience}</span></p>

        </div>
      </div>

      <h2 >List Of Teachers ({staff.length})</h2>
      <input
        style={{ width: "75%", padding: "4px 10px", height: "30px", borderRadius: "4px", border: "1px solid gray", background: "white", color: "black", outline: "none", fontSize: "13px", boxSizing: "border-box" }}
        type="text"
        placeholder="Search..."
        value={name}
        onChange={((e) => setName(e.target.value))}
      />
      <button
        style={{ height: "25px", padding: "0 12px", background: "#f87171", marginLeft: "8px", color: "black", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "bold" }}
        onClick={(() => setSearchText(name))}
      >
        Search
      </button>
      <br />

      <input style={{ background: "white", width: "75%", color: "black", text: "bold", padding: "4px 8px", borderRadius: "4px", border: "none", fontSize: "11px", fontWeight: "500", marginTop: "6px", marginBottom: "14px" }} type="text" placeholder="Name" value={add} onChange={((e) => setAdd(e.target.value))} />
      <p></p>

      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
        <input
          style={{ width: "75%", padding: "4px 10px", height: "30px", borderRadius: "4px", border: "1px solid gray", background: "white", color: "black", outline: "none", fontSize: "13px", boxSizing: "border-box" }}
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={((e) => setSubject(e.target.value))}
        />
        <button
          style={{ height: "30px", padding: "0 12px", background: "green", color: "black", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: "bold" }}
          onClick={edit ? handleEdit : handleAdd}
        >
          {edit ? "Save" : "Add"}
        </button>
      </div>

      <table className="w-full text-left border-collapse mt-4 text-white">
        <tr className="border-b border-gray-600 text-gray-300 text-sm">
          <th>#</th>
          <th>Name</th>
          <th>Subject</th>
          <th>Actions</th>
        </tr>
        {filterdStaff.map((teacher, index) => (
          <tr key={teacher.id}>
            <td className="p-3">{index + 1}</td>
            <td className="p-3">{teacher.name}</td>
            <td className="p-3">{teacher.subject}</td>
            <td className="p-3">
              
              <button style={{ background: "#eab308", color: "black", padding: "4px 8px", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: "bold", marginRight: "14px" }}
                onClick={() => {
                  setAdd(teacher.name);
                  setEdit(teacher.id);
                  setSubject(teacher.subject);
                }}>Edit</button>

              <button style={{ background: "red", color: "black", padding: "4px 8px", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: "bold", marginRight: "14px" }} onClick={() => {
                handleDelete(teacher.id)
              }}>Delete</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default StaffList;