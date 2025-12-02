"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");

  // Toast System
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Delete Confirmation
  const [confirmDelete, setConfirmDelete] = useState({
    show: false,
    productId: null,
  });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 1500);
  };

  // Fetch products
  const getProducts = async () => {
    const res = await fetch(`/api/products`, { cache: "no-store" });
    const data = await res.json();
    setProducts(data.products);
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Filter UI only
  const filteredProducts = products.filter((p) =>
    p.category.toLowerCase().includes(category.toLowerCase())
  );

  // Ask delete
  const askDelete = (id) => {
    setConfirmDelete({ show: true, productId: id });
  };

  // Final delete
  const deleteProduct = async () => {
    const id = confirmDelete.productId;
    if (!id) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setProducts(products.filter((p) => p._id !== id));
      showToast("Product removed!", "danger");
    } else {
      showToast("Failed to delete product.", "warning");
    }

    setConfirmDelete({ show: false, productId: null });
  };

  return (
    <div className="container mt-3">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Our Products</h1>
        <p className="text-muted">Explore the best items available in our store.</p>
      </div>

      {/* Filter */}
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          placeholder="Search by category..."
          className="form-control w-50 shadow-sm"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ borderRadius: "10px", padding: "10px" }}
        />
      </div>

      {/* Products */}
      <div className="row">
        {filteredProducts.map((p) => (
  <div className="col-md-4 col-lg-3 mb-4" key={p._id}>
    <div
      className="card shadow-sm border-0 h-100 product-card"
      style={{
        borderRadius: "15px",
        transition: "0.3s",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      {/* IMAGE */}
      {p.picture && (
        <img
          src={p.picture}
          alt={p.name}
          className="card-img-top"
          style={{
            height: "220px",
            objectFit: "cover",
          }}
        />
      )}

      {/* BODY */}
      <div className="card-body d-flex flex-column">

        {/* Name */}
        <h5 className="card-title fw-bold">{p.name}</h5>

        {/* Price + Category */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <p className="text-success fw-bold mb-0">RS.{p.price}</p>
          <span className="badge bg-primary">{p.category}</span>
        </div>

        {/* Description (2 lines only) */}
        <p
          className="text-muted flex-grow-1"
          style={{
            fontSize: "14px",
            lineHeight: "1.3",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {p.description}
        </p>

        {/* Buttons */}
        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-dark btn-sm">Add To Cart</button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => askDelete(p._id)}
          >
            Remove
          </button>
        </div>

      </div>
    </div>
  </div>
))}

      </div>

      {/* Hover Effect */}
      <style>
        {`
          .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          }
        `}
      </style>

      {/* DELETE CONFIRMATION TOAST */}
      {confirmDelete.show && (
        <div
          className="toast align-items-center text-bg-warning position-fixed top-0 end-0 m-3 show"
          style={{ zIndex: 1055 }}
        >
          <div className="d-flex flex-column p-2">
            <div>Are you sure you want to delete this product?</div>

            <div className="mt-2 d-flex justify-content-end gap-2">
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => setConfirmDelete({ show: false, productId: null })}
              >
                No
              </button>

              <button
                className="btn btn-sm btn-danger"
                onClick={deleteProduct}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS / ERROR TOAST */}
      {toast.show && (
        <div
          className={`toast text-bg-${toast.type} position-fixed top-0 end-0 m-3 show`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body">{toast.message}</div>
            <button
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setToast({ show: false, message: "", type: "success" })}
            ></button>
          </div>
        </div>
      )}
    </div>
  );
}
