import { useState } from "react";

export default function Login() {
  const [user, setUser] = useState("");

  const handleLogin = () => {
    if (user === "admin") {
      window.location.href = "/employee";
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="p-6 bg-green-100 shadow">
        <h1 className="mb-4" text-bold-500>Login</h1>
        <input onChange={(e)=>setUser(e.target.value)} placeholder="Username" className="border p-2"/>
        <button onClick={handleLogin} className="bg-blue-500 text-white p-2 mt-2">
          Login
        </button>
      </div>
    </div>
  );
}