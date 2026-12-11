import axios from "axios";
import {useState} from "react";

const CadastrarUsuario = () => {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [escolha, setEscolha] = useState("")
    const [mensagem, setMensagem] = useState("")
    const [enviando, setEnviando] = useState(false)

    const handleCadastrarUsuario = async (e) => {
        e.preventDefault()
        setEnviando(true)
        setMensagem("")
        try {
            const { data } = await axios.post("/admin/cadastrarusuario", {
                nome: nome.trim(),
                email: email.trim(),
                senha: senha.trim(),
                escolha: escolha.trim(),
            })
            setMensagem(data.sucesso)
            setNome("")
            setEmail("")
            setSenha("")
            setEscolha("")
        } catch (error) {
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro)
            } else {
                setMensagem(error.message)
            }
        } finally {
            setEnviando(false)
        }
    }

    return (
        <form onSubmit={handleCadastrarUsuario}>
            <h2>Cadastrar usuário</h2>
            <div>
                <label htmlFor="cadastro-nome">Nome</label>
                <input id="cadastro-nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={150} />
            </div>
            <div>
                <label htmlFor="cadastro-email">E-mail</label>
                <input id="cadastro-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={150} />
            </div>
            <div>
                <label htmlFor="cadastro-senha">Senha (mínimo de 8 caracteres)</label>
                <input id="cadastro-senha" type="password" autoComplete="new-password" value={senha} onChange={(e) => setSenha(e.target.value)} maxLength={255} />
            </div>
            <div>
                <label htmlFor="cadastro-plano">Plano</label>
                <input id="cadastro-plano" value={escolha} onChange={(e) => setEscolha(e.target.value)} maxLength={50} />
            </div>
            <button type="submit" disabled={enviando}>Cadastrar</button>
            <p role="status">{mensagem}</p>
        </form>
    )
}

export default CadastrarUsuario;
