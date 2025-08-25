// import React, { useState } from "react";

// export default function Dropdown({ value,setTableData, setTable }) {
//   const [selectedTable, setSelectedTable] = useState("");
//   const [selectedId, setSelectedId] = useState("");
//   const tables = ["Excel_CSV_File", "Login_Table_01", "Table_fincancial", "UsersData"];

//   async function handleChange(e) {
//     const table = e.target.value;
//     setSelectedTable(table);
//     const url_Full_Table=`https://localhost:7048/api/Home?TableName=${table}`;
//     const url_Null_Empty_Table=`https://localhost:7048/api/Home/Error?TableName=${table}`;
//     var url="";
//     if(value==0){
//       url = url_Full_Table
//     }else{
//          url = url_Null_Empty_Table
//     }
//     const response = await fetch(url, {
//       method: "POST",
//     });

//     const data = await response.json();
//     console.log("Full Table Response:", data);

//     setTableData(data);
//     setTable(table); 
//   }

//   async function handleFullTable(e) {
//     const id = e.target.value;
//     setSelectedId(id);

//     if (!selectedTable) return;

//     const response = await fetch(
//       `https://localhost:7048/api/Home?TableName=${selectedTable}&id=${id}`,
//       { method: "POST" }
//     );

//     const data = await response.json();
//     console.log("Row Response:", data);

//     setTableData(data);
//     setTable(selectedTable);
//   }

//   return (
//     <div className="p-4">
//       <label>Select Table</label>
//       <select value={selectedTable} onChange={handleChange}>
//         <option value="" disabled>--Select Table--</option>
//         {tables.map((table, index) => (
//           <option key={index} value={table}>{table}</option>
//         ))}
//       </select>

//       {selectedTable && <div>Your Selected Table: {selectedTable}</div>}

//       <label>Choose Company Id</label>
//       <input type="text" value={selectedId} onChange={handleFullTable} />
//     </div>
//   );
// }





import React, { useState, useEffect } from "react";

export default function Dropdown({ isEditMode, setTableData, setTable }) {
  const [selectedTable, setSelectedTable] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const tables = ["Excel_CSV_File", "Login_Table_01", "Table_fincancial", "UsersData"];

  // Fetch data when table changes
  async function fetchData(tableName) {
    const url = isEditMode
      ? `https://localhost:7048/api/Home/Error?TableName=${tableName}`
      : `https://localhost:7048/api/Home?TableName=${tableName}`;

    const response = await fetch(url, { method: "POST" });
    const data = await response.json();
    console.log("API Response:", data);

    setTableData(data);
    setTable(tableName);
  }

  async function handleChange(e) {
    const table = e.target.value;
    setSelectedTable(table);
    fetchData(table);
  }

  async function handleFullTable(e) {
    const id = e.target.value;
    setSelectedId(id);

    if (!selectedTable) return;

    const response = await fetch(
      `https://localhost:7048/api/Home?TableName=${selectedTable}&id=${id}`,
      { method: "POST" }
    );

    const data = await response.json();
    console.log("Row Response:", data);

    setTableData(data);
    setTable(selectedTable);
  }

  // ✅ Re-fetch when edit mode toggles and table is already selected
  useEffect(() => {
    if (selectedTable) {
      fetchData(selectedTable);
    }
  }, [isEditMode]); // runs when isEditMode changes

  return (
    <div className="p-4">
      <label>Select Table</label>
      <select value={selectedTable} onChange={handleChange}>
        <option value="" disabled>--Select Table--</option>
        {tables.map((table, index) => (
          <option key={index} value={table}>{table}</option>
        ))}
      </select>

      {selectedTable && <div>Your Selected Table: {selectedTable}</div>}

      <label>Choose Company Id</label>
      <input type="text" value={selectedId} onChange={handleFullTable} />
    </div>
  );
}
