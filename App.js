import React from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";

function App() {
  return (
    <div>
      <h1>Employee Management System</h1>

      <AddEmployee />
      <EmployeeList />
    </div>
  );
}

export default App;