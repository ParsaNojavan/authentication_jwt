"use client";

import { useState } from "react";
import { login } from "../../lib/auth";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login: saveToken } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: any) {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include", // حتماً کوکی ارسال شود
    });

    if (!res.ok) throw new Error("Login failed");

    alert("Login successful!"); // یا ریدایرکت به صفحه پروفایل
  } catch (err: any) {
    alert(err.message);
  }
}


  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button>Login</button>
      </form>
    </div>
  );
}
