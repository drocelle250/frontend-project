import { useEffect, useState } from "react";
import axios from "axios";

export default function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/reports")
      .then(res => setData(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Monthly Report</h1>

      <table className="table-auto border mt-4">
        <thead>
          <tr>
            <th className='p-4'bg='blue'>Name</th>
            <th className='p-4'bg='green'>Position</th>
            <th className='p-4'>Department</th>
            <th className='p-4'>Net Salary</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.firstName} {d.lastName}</td>
              <td>{d.position}</td>
              <td>{d.department}</td>
              <td>{d.netSalary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}