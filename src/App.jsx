import React, { useState } from "react";
import "./index.css"; // optional, if you added it for styling

const App = () => {
  const employees = [
    { name: "Alice", department: "Engineering", salary: 85000 },
    { name: "Bob", department: "HR", salary: 60000 },
    { name: "Charlie", department: "Finance", salary: 75000 },
    { name: "Diana", department: "Engineering", salary: 95000 },
    { name: "Evan", department: "Marketing", salary: 68000 },
  ];

  const [data, setData] = useState(employees);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <div className="container">
      <h2>Employee Table (Sortable)</h2>

      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>
              Name {sortConfig.key === "name" && (sortConfig.direction === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("department")}>
              Department {sortConfig.key === "department" && (sortConfig.direction === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("salary")}>
              Salary {sortConfig.key === "salary" && (sortConfig.direction === "asc" ? "▲" : "▼")}
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr key={index} className={index % 2 === 0 ? "even" : "odd"}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
