import axios from "axios";
import { useState } from "react";

function CadastroPersonal() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function cadastrarPersonal(e) {
        e.preventDefault();
        setEnviando(true);
        setMensagem("");

        try {
            const resposta = await axios.post("/admin/cadastrarpersonal", {
                nome: nome.trim(),
                email: email.trim(),
                senha: senha.trim(),
            });

            if (resposta.data.sucesso) {
                setMensagem(resposta.data.sucesso);
                setNome("");
                setEmail("");
                setSenha("");
            } else {
                setMensagem(resposta.data.erro);
            }
        } catch (error) {
            setMensagem(error.response?.data?.erro || "Não foi possível cadastrar o personal.");
        }

        setEnviando(false);
    }

    return (
        <form onSubmit={cadastrarPersonal}>
            <h2>Cadastrar personal</h2>
            <div>
                <label htmlFor="personal-nome">Nome</label>
                <input id="personal-nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={150} />
            </div>
            <div>
                <label htmlFor="personal-email">E-mail</label>
                <input id="personal-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={150} />
            </div>
            <div>
                <label htmlFor="personal-senha">Senha (mínimo de 8 caracteres)</label>
                <input id="personal-senha" type="password" autoComplete="new-password" value={senha} onChange={(e) => setSenha(e.target.value)} maxLength={255} />
            </div>
            <button type="submit" disabled={enviando}>Cadastrar personal</button>
            <p role="status">{mensagem}</p>
        </form>
    );
}

export default CadastroPersonal;
