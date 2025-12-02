"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent!");
  };

  return (
    <div className="container mt-4">
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit} className="mt-3">
        <input className="form-control mb-2" placeholder="Your Name" name="name" onChange={handleChange} />

        <input className="form-control mb-2" placeholder="Email" name="email" onChange={handleChange} />

        <textarea className="form-control mb-2" placeholder="Message" name="message" onChange={handleChange}></textarea>

        <button className="btn btn-primary">Send Message</button>
      </form>
    </div>
  );
}
