"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm py-2">
      <div className="container d-flex align-items-center">

        {/* Logo */}
        <Link href="/" className="navbar-brand fw-bold me-4">
          QuickCart
        </Link>

        {/* Links */}
        <div className="d-flex flex-wrap">
          <Link href="/" className="nav-link text-white me-3">
            Home
          </Link>
          <Link href="/collection" className="nav-link text-white me-3">
            Collection
          </Link>
          <Link href="/productDetails" className="nav-link text-white me-3">
            Add Product
          </Link>
          <Link href="/description" className="nav-link text-white me-3">
            Description
          </Link>
          <Link href="/contact" className="nav-link text-white">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}
