"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-gray-400 shadow-sm py-2">
      <div className="container d-flex align-items-center">

        {/* Logo */}
        <Link href="/" className="navbar-brand fw-bold me-4">
          QuickCart
        </Link>

       
        <div className="d-flex">
          <Link href="/" className="nav-link text-white me-3">
            Home
          </Link>
          <Link href="/components/productDetails" className="nav-link text-white me-3">
            Add Product
          </Link>
          <Link href="/contact" className="nav-link text-white">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}
