import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    setError("");

    // 1. Try Admin Login
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      router.push("/admin/dashboard");
      return;
    } catch {}

    // 2. Try Employee Login
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/employee/auth/check-email`,
        { email }
      );

      localStorage.setItem("employee", JSON.stringify(res.data.employee));

      router.push("/employee/dashboard");
    } catch (err) {
      setError("Invalid credentials or not authorized");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">

      <div className="bg-white p-8 rounded-xl w-[400px]">

        <h2 className="text-xl font-bold mb-4 text-center">
          ProSync Login
        </h2>

        <input
          placeholder="Email"
          className="w-full p-3 border mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password (Admin only)"
          type="password"
          className="w-full p-3 border mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          onClick={login}
          className="w-full bg-orange-500 text-white p-3 rounded mt-2"
        >
          Login
        </button>

      </div>
    </div>
  );
}