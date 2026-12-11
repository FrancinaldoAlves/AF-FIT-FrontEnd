import axios from "axios";
import { useState } from "react";

function EditarSenha() {
    const [novaSenha, setNovaSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function editarSenha(e) {
        e.preventDefault();
        setMensagem("");
        setEnviando(true);

        try {
            const resposta = await axios.put("/aluno/editarsenha", { nova_senha: novaSenha });
            setMensagem(resposta.data.sucesso);
            setNovaSenha("");
        } catch (error) {
            setMensagem(error.response.data.erro);
        }

        setEnviando(false);
    }

    return (
        <section>
            <h2>Alterar senha</h2>
            <form onSubmit={editarSenha}>
                <label htmlFor="aluno-nova-senha">Nova senha</label>
                <input
                    id="aluno-nova-senha"
                    type="password"
                    autoComplete="new-password"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                />
                <button type="submit" disabled={enviando}>Salvar senha</button>
            </form>
            {mensagem && <p role="status">{mensagem}</p>}
        </section>
    );
}

export default EditarSenha;
