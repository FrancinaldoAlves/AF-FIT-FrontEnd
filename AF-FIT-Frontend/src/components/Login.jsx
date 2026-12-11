import axios from "axios";
import {useState} from "react";


const Login = ({ irParaDashboard }) => {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const[mensagem, setMensagem] = useState("")
    const [enviando, setEnviando] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setEnviando(true)
        setMensagem("")
        try {
            await axios.post("/login", {email, senha})
            await irParaDashboard()
        } catch (error) {
            setSenha("")
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro)
            } else {
                setMensagem(error.message)
            }
        }
        setEnviando(false)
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
        <p role="status">{mensagem}</p>
        <button type={"submit"} disabled={enviando}>Logar</button>
    </form>

}

export default Login;
