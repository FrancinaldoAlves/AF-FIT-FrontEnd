import axios from "axios";
import {useState} from "react";


const Login = () => {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const[mensagem, setMensagem] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const requestAPI = await axios.post("http://127.0.0.1:5000/login", {email, senha});
            setMensagem(requestAPI.data.sucesso)
            setEmail("")
            setSenha("")
        } catch (error) {
           setMensagem(error.response.data.erro)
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
            type={"text"}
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
