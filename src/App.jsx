// import { useState } from 'react'
// import './App.css'
// import TableView from './components/TableView'
// import Dropdown from './components/DropDown'

// function App() {
//   // const [tableData, setTableData] = useState([])
//   const [tableData, setTableData] = useState(null)
//   const [table, setTable] = useState("")
//   const [error,setError]=useState(0)
//  function handleChange(){
//   setError((prev)=>prev+1)
//  }
//   return (
//     <>
//       <Dropdown value={error} setTable={setTable} setTableData={setTableData} />
//       <TableView table={table} tableData={tableData} />
//       <button onClick={handleChange}>Edit Rows</button>
//     </>
//   )
// }

// export default App



import { useState } from 'react'
import './App.css'
import TableView from './components/TableView'
import Dropdown from './components/DropDown'

function App() {
  const [tableData, setTableData] = useState(null);
  const [table, setTable] = useState("");
  const [isEditMode, setIsEditMode] = useState(false); // NEW STATE

  function handleEditMode() {
    setIsEditMode((prev) => !prev); // Toggle Edit Mode
  }

  return (
    <>
      <Dropdown 
        isEditMode={isEditMode} 
        setTable={setTable} 
        setTableData={setTableData} 
      />
      <TableView table={table} tableData={tableData} isEditMode={isEditMode} />
      <button onClick={handleEditMode}>
        {isEditMode ? "View Full Table" : "Edit Rows"}
      </button>
    </>
  );
}

export default App;
