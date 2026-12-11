import './App.css'

import Login from "./components/Login.jsx";
import DashboardAdmin from "./components/DashboardAdmin.jsx";
import {useState} from "react";
function App() {
    const [tela, setTela] = useState("login");
  return (
    <>
        {tela === "login" && <Login irParaDashboard={() => setTela("dashboard")}/>}
        {tela === "dashboard" && <DashboardAdmin/>}
    </>
  )
}

export default App
