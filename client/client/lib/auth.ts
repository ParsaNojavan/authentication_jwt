"use client";

export async function signup(email: string, password: string) {
  const backendURL = "http://localhost:3000"; // NestJS port

  const res = await fetch(`${backendURL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.text();
  console.log("Signup response:", data);

//   if (!res.ok) {
//     throw new Error("Signup failed");
//   }

  return JSON.parse(data);
}


export async function login(email: string, password: string) {
  const res = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const text = await res.text(); // متن واقعی پاسخ
  console.log("Login response:", text); // این را در console مرورگر ببین

//   if (!res.ok) {
//     throw new Error(`Login failed: ${text}`);
//   }

  return JSON.parse(text);
}
