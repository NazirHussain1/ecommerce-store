"use client";
import { useState, useEffect } from "react";

export default function NewProductPage() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    picture: ""
  });

  const [errors, setErrors] = useState({});

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success"
  });

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ ...toast, show: false });
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const validateForm = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Product name is required.";
    if (!form.price) newErrors.price = "Price is required.";
    if (!form.category) newErrors.category = "Category is required.";
    if (!form.description.trim()) newErrors.description = "Description is required.";
    if (!form.picture.trim()) newErrors.picture = "Picture URL is required.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      setToast({ show: true, message: "Product added successfully!", type: "success" });
      setForm({ name: "", price: "", description: "", category: "", picture: "" });
      setErrors({});
    } else {
      setToast({ show: true, message: "Failed to add product", type: "danger" });
    }
  };

  return (
    <div className="container mt-3" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4 fw-bold">Add New Product</h2>

      <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-light">

        {/* Product Name */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Product Name</label>
          <input
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        {/* Price */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Price</label>
          <input
            type="number"
            className={`form-control ${errors.price ? "is-invalid" : ""}`}
            name="price"
            value={form.price}
            onChange={handleChange}
          />
          {errors.price && <div className="invalid-feedback">{errors.price}</div>}
        </div>

        {/* Category */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Category</label>
          <select
            className={`form-control ${errors.category ? "is-invalid" : ""}`}
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="">-- Select Category --</option>
            <option value="electronics">Electronics</option>
            <option value="clothes">Clothes</option>
            <option value="sports">Sports</option>
            <option value="mobile">Mobile</option>
            <option value="laptop">Laptop</option>
            <option value="shoes">Shoes</option>
          </select>
          {errors.category && <div className="invalid-feedback">{errors.category}</div>}
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Description</label>
          <textarea
            className={`form-control ${errors.description ? "is-invalid" : ""}`}
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
          />
          {errors.description && <div className="invalid-feedback">{errors.description}</div>}
        </div>

        {/* Picture URL */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Picture URL</label>
          <input
            type="text"
            className={`form-control ${errors.picture ? "is-invalid" : ""}`}
            name="picture"
            value={form.picture}
            onChange={handleChange}
          />
          {errors.picture && <div className="invalid-feedback">{errors.picture}</div>}
        </div>

                {/* Submit */}
        <button
          className="btn btn-primary w-100 py-2 fw-semibold"
          disabled={!form.name || !form.price || !form.category || !form.description || !form.picture}
        >
          Add Product
        </button>
      </form>

      {/* Toast */}
      {toast.show && (
        <div className={`toast text-bg-${toast.type} position-fixed top-0 end-0 m-3 show`}>
          <div className="d-flex">
            <div className="toast-body">{toast.message}</div>
            <button className="btn-close btn-close-white me-2 m-auto" onClick={() => setToast({ ...toast, show: false })}></button>
          </div>
        </div>
      )}
    </div>
  );
}
