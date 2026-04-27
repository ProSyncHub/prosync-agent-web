import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "../components/navbar";

export default function EmployeeDashboard() {
  const router = useRouter();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("employee");

    if (!stored) {
      router.push("/employee/login");
      return;
    }

    setEmployee(JSON.parse(stored));
  }, []);

  const logout = () => {
    localStorage.removeItem("employee");
    router.push("/employee/login");
  };

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="container">
      <Navbar role="employee" />
      <div className="card">
        <h2>Welcome {employee.name || "Employee"}</h2>
        <p>{employee.email}</p>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}