import React, { useState } from "react";

const URL = "https://localhost:7048/api/Home/update"; // 

const TableView = ({ table, tableData }) => {
  const [edit, setEdit] = useState(false);
  const [ID, setId] = useState(null);
  const [formData, setFormData] = useState({});

  if (!tableData || !tableData.headers || !tableData.rows) {
    return <p>Loading table...</p>;
  }

  const headers = Object.keys(tableData.headers);

  function handleEdit(id, row) {
    setEdit(true);
    setId(id);
    setFormData({ ...row });
  }

  function handleChange(e, key) {
    setFormData({
      ...formData,
      [key]: e.target.value,
    });
  }

async function handleSave() {
  const payload = {
    tableName: table,
    id: ID,
    columns: formData,
  };

  console.log("Sending payload:", payload);

  await fetch(URL, {
    method: "PUT",
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Update UI instantly (without refresh)
  const updatedRows = tableData.rows.map((row) =>
    row.UserId === ID ? { ...row, ...formData } : row
  );

  tableData.rows = updatedRows; // directly update prop object (not ideal in React)

  setEdit(false);
  setId(null);
}


  return (
    <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {headers.map((key, index) => (
            <th key={index}>{tableData.headers[key] || key}</th>
          ))}
          <th>Save/Edit</th>
        </tr>
      </thead>
      <tbody>
        {tableData.rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {headers.map((key, index) =>
  edit && ID === row["UserId"] ? (
    <td key={index}>
      <input
        value={formData[key] || ""}
        onChange={(e) => handleChange(e, key)}
      />
    </td>
  ) : (
    <td key={index}>
      {typeof row[key] === "object" && row[key] !== null
        ? JSON.stringify(row[key])
        : row[key]}
    </td>
  )
)}

            <td>
              {edit && ID === row["UserId"] ? (
                <button onClick={handleSave}>Save</button>
              ) : (
                <button onClick={() => handleEdit(row["UserId"], row)}>
                  Edit
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableView;
