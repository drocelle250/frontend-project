import { useState, useEffect } from "react";
import API from "../services/api";

const Employee = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await API.get("/employee");
        setEmployees(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadData();
  }, []);

  return (
    <div>
      <h2>Employees</h2>

      {employees.map((emp, index) => (
        <p key={index}>
          {emp.firstName} {emp.lastName}
        </p>
      ))}
    </div>
  );
};

export default Employee;