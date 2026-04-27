import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import Navbar from "../components/navbar";

export default function AdminDashboard() {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [employees, setEmployees] = useState([]);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdmin();
    fetchEmployees();
  }, []);

  const fetchAdmin = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/auth/me`,
        { withCredentials: true }
      );
      setAdmin(res.data.admin);
    } catch {
      router.push("/admin/login");
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/employees`,
        { withCredentials: true }
      );
      setEmployees(res.data.employees);
    } catch (err) {
      console.log(err);
    }
  };

  const addEmployee = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/employees`,
        { name, email },
        { withCredentials: true }
      );

      setEmail("");
      setName("");

      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    await axios.patch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/admin/employees/${id}/status`,
      { isActive: !currentStatus },
      { withCredentials: true }
    );

    fetchEmployees();
  };

  const logout = async () => {
    await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/admin/auth/logout`,
      {},
      { withCredentials: true }
    );
    router.push("/admin/login");
  };

  if (loading) return <p>Loading...</p>;

  return (
    
    <div className="container">
      <Navbar role="admin" />
      <div className="card" style={{ width: "700px" }}>
        <h2>Admin Dashboard</h2>

        <p><strong>{admin?.name}</strong> ({admin?.email})</p>

        <hr />

        <h3>Add Employee</h3>

        <input
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Employee Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={addEmployee}>Add Employee</button>

        <hr />

        <h3>Employees</h3>

        {employees.map((emp) => (
          <div
            key={emp._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #eee",
              borderRadius: "8px",
            }}
          >
            <div>
              <strong>{emp.name || "No Name"}</strong>
              <p>{emp.email}</p>
            </div>

            <button
              onClick={() => toggleStatus(emp._id, emp.isActive)}
              style={{
                background: emp.isActive ? "green" : "red",
              }}
            >
              {emp.isActive ? "Active" : "Disabled"}
            </button>
          </div>
        ))}

        <hr />

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}