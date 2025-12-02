"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MdAccountCircle } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";

export default function Navbar() {
  const [user, setUser] = useState(null); // store user info
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    // Load user info from localStorage (after login)
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    setUser(null);
    setDropdown(false);
    // optionally redirect to home
  };

  const toggleCart = () => {
    console.log("Open cart sidebar or redirect to cart page");
  };

  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm py-2 relative">
      <div className="container d-flex align-items-center justify-content-between">
        {/* Logo */}
        <Link href="/" className="navbar-brand fw-bold me-4 text-white">
          QuickCart
        </Link>

        {/* Links */}
        <div className="d-flex flex-wrap align-items-center">
          <Link href="/" className="nav-link text-white me-3">Home</Link>
          <Link href="/collection" className="nav-link text-white me-3">Collection</Link>
          <Link href="/description" className="nav-link text-white me-3">Description</Link>
          <Link href="/contact" className="nav-link text-white me-3">Contact</Link>

          {/* Admin-only link */}
          {user?.role === "admin" && (
            <Link href="/add-product" className="nav-link text-white me-3">Add Product</Link>
          )}
        </div>

        {/* User Account + Cart */}
        <div className="d-flex align-items-center position-relative">
          {/* User Dropdown */}
          {user ? (
            <div
              onMouseOver={() => setDropdown(true)}
              onMouseLeave={() => setDropdown(false)}
              className="relative"
            >
              <div className="cursor-pointer flex items-center">
                <MdAccountCircle className="text-2xl md:text-3xl mx-2 text-pink-600" />
              </div>

              {dropdown && (
                <div className="absolute right-0 bg-white top-2 py-2 rounded-md px-4 w-40 shadow-lg border border-gray-200 z-50">
                  <ul className="space-y-1">
                    <li>
                      <Link href="/myaccount" className="block py-1 hover:text-pink-700 text-sm text-gray-700 transition-colors">
                        My Account
                      </Link>
                    </li>
                    <li>
                      <Link href="/orders" className="block py-1 hover:text-pink-700 text-sm text-gray-700 transition-colors">
                        Orders
                      </Link>
                    </li>
                    <li
                      onClick={logout}
                      className="block py-1 hover:text-pink-700 text-sm text-gray-700 transition-colors cursor-pointer"
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-pink-600 px-3 py-1 rounded-md text-sm text-white mx-2 hover:bg-pink-700 transition-colors"
            >
              Login
            </Link>
          )}

          {/* Cart Icon */}
          <IoCartOutline
            onClick={toggleCart}
            className="text-2xl md:text-3xl text-gray-200 hover:text-pink-600 cursor-pointer transition-colors"
          />
        </div>
      </div>
    </nav>
  );
}
