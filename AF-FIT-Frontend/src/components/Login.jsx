import axios from "axios";
import {useState} from "react";


const Login = ({ irParaDashboard }) => {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const[mensagem, setMensagem] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            await axios.post("/login", {email, senha})
            setEmail("")
            setSenha("")

            const requestAPI = await axios.get("/admin/dashboard")
            if (requestAPI.data.sucesso) {
                irParaDashboard()
            } else {
                setMensagem(requestAPI.data.erro)
            }
        } catch (error) {
            setMensagem(error.response?.data?.erro || "Não foi possível acessar o servidor.")
        }
    }
    return <form onSubmit={handleLogin}>
        <input
            type={"email"}
            placeholder={"Digite o seu email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />
        <input
            type={"password"}
            placeholder={"Digite a sua senha"}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
        />
        <br/>
        <p>{mensagem}</p>
        <button type={"submit"}>Logar</button>
    </form>

}

export default Login;
