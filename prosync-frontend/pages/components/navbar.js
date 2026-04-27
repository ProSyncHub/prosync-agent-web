import { useRouter } from "next/router";

export default function Navbar({ role }) {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("employee");
    router.push("/");
  };

  return (
    <div className="bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold">ProSync</h1>

      <div className="space-x-4">
        {role === "admin" && (
          <button onClick={() => router.push("/admin/dashboard")}>
            Admin Panel
          </button>
        )}

        {role === "employee" && (
          <button onClick={() => router.push("/employee/dashboard")}>
            Dashboard
          </button>
        )}

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}