import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-blue-900 text-white p-4 flex gap-6">
      <Link to="/employee">Employee</Link>
      <Link to="/department">Department</Link>
      <Link to="/salary">Salary</Link>
      <Link to="/reports">Reports</Link>
      <Link to="/">Logout</Link>
    </div>
  );
}