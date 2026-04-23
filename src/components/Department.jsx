import { useState } from "react";
import axios from "axios";

export default function Department() {
  const [form, setForm] = useState({
    departmentCode: "",
    departmentName: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/department", form);
    alert("Department saved!");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Department</h1>

      <input name="departmentCode" placeholder="Code" onChange={handleChange} className="input" />
      <input name="departmentName" placeholder="Name" onChange={handleChange} className="input" />

      <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 mt-3">
        Save
      </button>
    </div>
  );
}