import axios from "axios";
import { useState } from "react";

function EditarSenha({ confirmarAluno }) {
    const [email, setEmail] = useState("");
    const [senhaAtual, setSenhaAtual] = useState("");
    const [novaSenha, setNovaSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function editarSenha(e) {
        e.preventDefault();
        setMensagem("");
        setEnviando(true);

        const emailConfirmado = email.trim();

        try {
            await axios.post("/login", { email: emailConfirmado, senha: senhaAtual });

            if (await confirmarAluno()) {
                const resposta = await axios.patch("/aluno/editarsenha", {
                    email: emailConfirmado,
                    nova_senha: novaSenha.trim(),
                });
                setNovaSenha("");
                setMensagem(resposta.data.sucesso);
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro);
            } else {
                setMensagem(error.message);
            }
        }

        setSenhaAtual("");
        setEnviando(false);
    }

    return (
        <section className="cartao cartao-formulario">
            <h2>Segurança da conta</h2>
            <form className="formulario" onSubmit={editarSenha}>
                <fieldset disabled={enviando}>
                    <legend>Confirme sua conta</legend>
                    <div>
                        <label htmlFor="aluno-email">E-mail</label>
                        <input id="aluno-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="aluno-senha-atual">Senha atual</label>
                        <input id="aluno-senha-atual" type="password" autoComplete="current-password" value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="aluno-nova-senha">Nova senha</label>
                        <input id="aluno-nova-senha" type="password" autoComplete="new-password" maxLength={255} value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} />
                    </div>
                    <button type="submit">{enviando ? "Salvando…" : "Salvar senha"}</button>
                </fieldset>
            </form>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
        </section>
    );
}

export default EditarSenha;
