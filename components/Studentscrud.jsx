import React, { useState } from "react";

function StudentCrud() {
  // state for the student data
  const [students, setStudents] = useState([
    { id: 1, name: "Thabo Mkhize", category: "Science", price: 250 },
    { id: 2, name: "Lindiwe Ndlovu", category: "Arts", price: 300 }
  ]);

  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  // Edit states
  const [editId, setEditId] = useState(null);

  // CREATE or UPDATE Student
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !category || !price) return;

    if (editId) {
      // Update existing
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, name, category, price: parseFloat(price) }
            : student
        )
      );
      setEditId(null);
    } else {
      // Create new
      const newStudent = {
        id: Date.now(), // Simple unique ID
        name,
        category,
        price: parseFloat(price)
      };
      setStudents([...students, newStudent]);
    }

    // Reset form
    setName("");
    setCategory("");
    setPrice("");
  };

  // EDIT Student: Populate form with existing data
  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setCategory(student.category);
    setPrice(student.price);
  };

  // DELETE Student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2> Product student Management CRUD</h2>

      {/* Form for Create / Edit */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button type="submit" style={{ padding: "6px 12px" }}>
          {editId ? "Update Student" : "Add Student"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setCategory("");
              setPrice("");
            }}
            style={{ padding: "6px 12px", marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Table for Read */}
      <table border="1" style={{ width: "100%", textAlign: "left", }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>results</th>
          </tr>
        </thead> 
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.category}</td>
              <td>R{student.price}</td>
              <td>
                <button
                  onClick={() => handleEdit(student)}
                
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(student.id)}
                  
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentCrud;