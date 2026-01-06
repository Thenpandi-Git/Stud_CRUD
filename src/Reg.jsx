import { useEffect, useState } from "react";
import "./Style.css";

const BASE_URL = "http://localhost:9090/api/students";

export default function Reg() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", email: "", course: "", year: "" });
  const [searchId, setSearchId] = useState("");

  // useEffect(() => {
  //   loadAll();
  // }, []);

  /* -------------------- API CALLS -------------------- */
  const loadAll = async () => {
    const res = await fetch(`${BASE_URL}/getAll`);
    const data = await res.json();
    setStudents(data);
  };

  const createStudent = async (student) => {
    await fetch(`${BASE_URL}/Add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
  };

  const updateStudent = async (id, student) => {
    await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    loadAll();
  };

  const getStudentById = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Student not found");
    return res.json();
  };

  /* -------------------- HANDLERS -------------------- */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      email: form.email,
      course: form.course,
      year: Number(form.year),
    };

    if (form.id) {
      await updateStudent(form.id, payload);
      alert("Student updated successfully!");
    } else {
      await createStudent(payload);
      alert("Student created successfully!");
    }

    resetForm();
    loadAll();
  };

  const editStudent = (student) => {
    setForm(student);
  };

  const resetForm = () => {
    setForm({ id: "", name: "", email: "", course: "", year: "" });
  };

  const searchStudent = async () => {
    if (!searchId) return alert("Enter Student ID");
    try {
      const student = await getStudentById(searchId);
      setStudents([student]);
    } catch (e) {
      alert(e.message);
      setStudents([]);
    }
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="container">
      <h1>Student Enrollment</h1>

      {/* SEARCH */}
      <div id="search">
        <input
          type="number"
          placeholder="Enter Student ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button id="btn1" type="button" onClick={searchStudent}>Search</button>
        <button className="btn1 bb" type="button" onClick={loadAll}>Show All</button>
      </div>

      {/* FORM */}
      <form id="studentForm" onSubmit={handleSubmit}>
        <div id="insert">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
          <input name="course" value={form.course} onChange={handleChange} placeholder="Course" />
          <input name="year" value={form.year} onChange={handleChange} placeholder="Year" type="number" />
        </div>

        <div id="btn">
          <button className="sub" type="submit">Save</button>
          <button className="sub cl" type="button" onClick={resetForm}>Cancel</button>
        </div>
      </form>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="studentTable">
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email || "-"}</td>
              <td>{s.course || "-"}</td>
              <td>{s.year || "-"}</td>
              <td>
                <div id="change">
                  <button className="edit" onClick={() => editStudent(s)}>Edit</button>
                  <button className="delete" onClick={() => deleteStudent(s.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
