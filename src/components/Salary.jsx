import { useState } from "react";
import axios from "axios";

export default function Salary() {
  const [form, setForm] = useState({
    grossSalary: "",
    totalDeduction: "",
    month: "",
    employeeNumber: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const netSalary = form.grossSalary - form.totalDeduction;

    await axios.post("http://localhost:5000/salary", {
      ...form,
      netSalary,
    });

    alert("Salary saved!");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Salary</h1>

      <input name="grossSalary" placeholder="Gross Salary" onChange={handleChange} className="input" />
      <input name="totalDeduction" placeholder="Deduction" onChange={handleChange} className="input" />
      <input name="month" placeholder="Month" onChange={handleChange} className="input" />

      <button onClick={handleSubmit} className="bg-purple-500 text-white px-4 py-2 mt-3">
        Save
      </button>
    </div>
  );
}