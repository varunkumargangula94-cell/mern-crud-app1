import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);            // Stores all items
  const [form, setForm] = useState({ name: "", email: "" }); // Form input
  const [editId, setEditId] = useState(null);       // ID of item being edited

  // Use relative path because of proxy in package.json
  const API_URL = "/items";

  // Fetch all items from backend
  const fetchItems = async () => {
    try {
      const res = await axios.get(API_URL);
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err.message);
      alert("Cannot fetch items. Is the backend running?");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Create a new item
  const createItem = async () => {
    if (!form.name || !form.email) return alert("Please fill all fields");
    try {
      await axios.post(API_URL, form);
      setForm({ name: "", email: "" });
      fetchItems();
    } catch (err) {
      console.error("Error creating item:", err.message);
      alert("Failed to create item.");
    }
  };

  // Update an existing item
  const updateItem = async () => {
    if (!form.name || !form.email) return alert("Please fill all fields");
    try {
      await axios.put(`${API_URL}/${editId}`, form);
      setForm({ name: "", email: "" });
      setEditId(null);
      fetchItems();
    } catch (err) {
      console.error("Error updating item:", err.message);
      alert("Failed to update item.");
    }
  };

  // Delete an item
  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchItems();
    } catch (err) {
      console.error("Error deleting item:", err.message);
      alert("Failed to delete item.");
    }
  };

  // Populate form for editing
  const editItem = (item) => {
    setForm({ name: item.name, email: item.email });
    setEditId(item._id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Full-Stack CRUD App</h2>

      <div style={{ marginBottom: "10px" }}>
        <input
          style={{ marginRight: "10px", padding: "5px" }}
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          style={{ marginRight: "10px", padding: "5px" }}
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {editId ? (
          <button onClick={updateItem} style={{ padding: "5px 10px" }}>
            Update
          </button>
        ) : (
          <button onClick={createItem} style={{ padding: "5px 10px" }}>
            Add
          </button>
        )}
      </div>

      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {items.map((item) => (
          <li key={item._id} style={{ marginBottom: "10px" }}>
            <strong>{item.name}</strong> - {item.email}{" "}
            <button onClick={() => editItem(item)} style={{ marginLeft: "10px" }}>
              Edit
            </button>{" "}
            <button onClick={() => deleteItem(item._id)} style={{ marginLeft: "5px" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
