import { useState, useEffect } from "react";

const API = "http://localhost:3000/api/listings";
// What the form looks like when it is blank
const emptyForm = { title: "", description: "", price: "", category: "", stock: "" };

function MyListings() {
  const [listings, setListings] = useState([]); // my products from the database
  const [form, setForm] = useState(emptyForm); // what is typed in the inputs
  const [editId, setEditId] = useState(null); // id being edited (null = adding new)
  const [message, setMessage] = useState(""); // error message to show

  // Headers sent with every request, including the login token
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  // READ: get my listings and put them in state
  async function loadListings() {
    const res = await fetch(API, { headers });
    const data = await res.json();
    if (res.ok) setListings(data);
    else setMessage(data.message);
  }

  // Run once when the page opens
  useEffect(() => {
    loadListings();
  }, []);

  // Update the one field the user is typing in
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Clear the form and leave edit mode
  function resetForm() {
    setForm(emptyForm);
    setEditId(null);
    setMessage("");
  }

  // CREATE or UPDATE, depending on whether we are editing
  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    const url = editId ? `${API}/${editId}` : API;
    const method = editId ? "PUT" : "POST";
    const res = await fetch(url, { method, headers, body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) return setMessage(data.message);
    resetForm();
    loadListings(); // refresh the list
  }

  // Fill the form with the chosen listing
  function startEdit(item) {
    const { title, description, price, category, stock } = item;
    setForm({ title, description, price, category, stock });
    setEditId(item._id);
  }

  // DELETE one listing after the user confirms
  async function handleDelete(id) {
    if (!window.confirm("Delete this listing?")) return;
    const res = await fetch(`${API}/${id}`, { method: "DELETE", headers });
    const data = await res.json();
    if (!res.ok) return setMessage(data.message);
    if (id === editId) resetForm();
    loadListings();
  }

  return (
    <div>
      <h2>My listings</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input name="price" type="number" min="0" step="any" placeholder="Price (EGP)" value={form.price} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <input name="stock" type="number" min="0" placeholder="Stock" value={form.stock} onChange={handleChange} required />
        <button type="submit">{editId ? "Save changes" : "Add listing"}</button>
        {editId && <button type="button" onClick={resetForm}>Cancel</button>}
      </form>

      {listings.length === 0 && <p>No listings yet. Add your first one above.</p>}

      <ul>
        {listings.map((item) => (
          <li key={item._id}>
            <strong>{item.title}</strong>: {item.price} EGP, {item.category}, stock {item.stock}
            <p>{item.description}</p>
            <button onClick={() => startEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyListings;