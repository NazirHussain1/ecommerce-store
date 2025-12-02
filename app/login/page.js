"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.token) {
      // Login successful
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      router.push("/"); // redirect to home
    } else {
      // Login failed
      setMsg(data.message || data.error);

      // If account doesn't exist, redirect to signup
      if (data.error === "User not found") {
        setTimeout(() => {
          router.push("/signup");
        }, 1500); // optional delay to show the message
      }
    }
  };

  return (
    <div className="container">
      <h2 className="my-4">Login</h2>

      <input
        className="form-control my-2"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="form-control my-2"
        placeholder="Password"
        type="password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button className="btn btn-dark mt-2" onClick={handleLogin}>
        Login
      </button>

      <p className="mt-3 text-danger">{msg}</p>
    </div>
  );
}
