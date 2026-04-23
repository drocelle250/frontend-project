import { useState } from "react";
import axios from "axios";

export default function Employee() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    position: "",
    address: "",
    telephone: "",
    gender: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/employee", form);
    alert("Employee saved!");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Employee</h1>

      <input name="firstName" placeholder="First Name" onChange={handleChange} className="input" />
      <input name="lastName" placeholder="Last Name" onChange={handleChange} className="input" />
      <input name="position" placeholder="Position" onChange={handleChange} className="input" />

      <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 mt-3">
        Save
      </button>
    </div>
  );
}