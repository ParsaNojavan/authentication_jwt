"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  email: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("http://localhost:3000/users/me", {
          credentials: "include", // مهم: کوکی را ارسال می‌کند
        });

        if (!res.ok) throw new Error("Not authorized");

        const data = await res.json();
        setUser(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Profile</h1>
      <p>ID: {user?.id}</p>
      <p>Email: {user?.email}</p>
    </div>
  );
}
