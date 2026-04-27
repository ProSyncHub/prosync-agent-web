import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function EmployeeLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/employee/auth/check-email`,
        { email }
      );

      // Save session (local storage for now)
      localStorage.setItem("employee", JSON.stringify(res.data.employee));

      router.push("/employee/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Employee Login</h2>

        <input
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}