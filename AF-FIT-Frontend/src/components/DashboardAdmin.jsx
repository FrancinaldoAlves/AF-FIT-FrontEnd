import axios from "axios";
import {useState} from "react";


const DashboardAdmin = () => {
    const[mensagem, setMensagem] = useState("")
    const handleDashboard = async (e) => {
        e.preventDefault()
        try {
            const requestAPI = await axios.get("http://127.0.0.1:5000/admin/dashboard");
            setMensagem(requestAPI.data.sucesso)
        } catch (error) {
            setMensagem(error.response.data.erro)
        }
    }
    return <div>
        <h1>{mensagem}</h1>
        <button onClick={handleDashboard}>Entrar</button>
    </div>
}

export default DashboardAdmin;