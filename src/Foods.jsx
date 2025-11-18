import { useEffect, useState, useRef } from "react";

export default function Foods({ user }) {
  const [foods, setFoods] = useState([]);

  // Form fields for food items
  const [form, setForm] = useState({
    id: null,
    name: "",
    category: "",
    calories: "",
    price: "",
    photo: "",
  });
  const [editing, setEditing] = useState(false);
  const fileInputRef = useRef(null);

  // Updated API URL
  const API_URL = "http://localhost:5000/foods";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setFoods(data))
      .catch((err) => console.error("Error fetching foods:", err));
  }, []);

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      category: "",
      calories: "",
      price: "",
      photo: "",
    });
    if (fileInputRef.current) fileInputRef.current.value = null;
    setEditing(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return setForm((f) => ({ ...f, photo: "" }));

    const reader = new FileReader();
    reader.onload = (ev) =>
      setForm((f) => ({ ...f, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };

    try {
      if (editing) {
        await fetch(`${API_URL}/${form.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        setFoods((prev) =>
          prev.map((f) => (f.id === form.id ? { ...form } : f))
        );
      } else {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const newFood = await res.json();
        setFoods((prev) => [newFood, ...prev]);
      }
      resetForm();
    } catch (err) {
      console.error("Error saving food:", err);
      alert("Failed to save food.");
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4 text-center">🍔 Delicious Food Menu</h3>

      {/* Form */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">
            {editing ? "Edit Food" : "Add New Food"}
          </h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-md-3">
                <input
                  className="form-control form-control-sm"
                  placeholder="Food Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="Calories"
                  type="number"
                  value={form.calories}
                  onChange={(e) =>
                    setForm({ ...form, calories: e.target.value })
                  }
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control form-control-sm"
                  placeholder="Price"
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                />
              </div>
              <div className="col-md-2">
                <input
                  type="file"
                  accept="image/*"
                  className="form-control form-control-sm"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </div>
              <div className="col-md-1 d-grid">
                <button
                  className={`btn ${
                    editing ? "btn-warning" : "btn-success"
                  } btn-sm`}
                  type="submit"
                >
                  {editing ? "Save" : "Add"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Food Grid */}
      {foods.length === 0 ? (
        <p className="text-center text-muted">
          No food available yet.
        </p>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {foods.map((f) => (
            <div className="col" key={f.id}>
              <div className="card h-100 shadow-sm">
                <div
                  style={{
                    height: "220px",
                    background: "#f8f9fa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {f.photo ? (
                    <img
                      src={f.photo}
                      className="card-img-top"
                      alt={f.name}
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain",
                        padding: "10px",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: "3rem" }}>🍱</span>
                  )}
                </div>

                <div className="card-body">
                  <h5 className="text-center card-title text-truncate">
                    {f.name}
                  </h5>
                  <p className="text-center mb-1">
                    <span className="badge bg-secondary">
                      {f.category}
                    </span>
                  </p>
                  <p className="text-center small mb-2">
                    {f.calories
                      ? `${f.calories} kcal • `
                      : ""}
                    ₱{parseFloat(f.price).toFixed(2)}
                  </p>

                  <div className="d-flex justify-content-center gap-2 mt-3">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleEdit(f)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(f.id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
