import axios from "axios";
import {useState} from "react";
import SeletorPlano from "../SeletorPlano.jsx";

const CadastrarUsuario = () => {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [escolha, setEscolha] = useState("")
    const [erroPlano, setErroPlano] = useState(false)
    const [mensagem, setMensagem] = useState("")
    const [enviando, setEnviando] = useState(false)

    const handleCadastrarUsuario = async (e) => {
        e.preventDefault()
        setMensagem("")
        if (!escolha) {
            setErroPlano(true)
            e.currentTarget.querySelector('[name="escolha"]').focus()
            return
        }
        setEnviando(true)
        try {
            const { data } = await axios.post("/admin/cadastrarusuario", {
                nome: nome.trim(),
                email: email.trim(),
                senha: senha.trim(),
                escolha,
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
        <form className="cartao cartao-formulario formulario" onSubmit={handleCadastrarUsuario}>
            <h2>Dados do aluno</h2>
            <div className="campos-cadastro">
                <div className="campo">
                    <label htmlFor="cadastro-nome">Nome</label>
                    <input id="cadastro-nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={150} />
                </div>
                <div className="campo">
                    <label htmlFor="cadastro-email">E-mail</label>
                    <input id="cadastro-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={150} />
                </div>
            </div>
            <div>
                <label htmlFor="cadastro-senha">Senha (mínimo de 8 caracteres)</label>
                <input id="cadastro-senha" type="password" autoComplete="new-password" value={senha} onChange={(e) => setSenha(e.target.value)} maxLength={255} />
            </div>
            <SeletorPlano
                escolha={escolha}
                aoEscolher={(plano) => {
                    setEscolha(plano)
                    setErroPlano(false)
                }}
                erro={erroPlano}
                desabilitado={enviando}
            />
            <button type="submit" disabled={enviando}>{enviando ? "Cadastrando…" : "Cadastrar usuário"}</button>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
        </form>
    )
}

export default CadastrarUsuario;
