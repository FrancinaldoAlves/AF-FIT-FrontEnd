import { useState } from "react";
import axios from "axios";

function ApagarFicha({ alunoId, inativas = false, aoApagar }) {
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);
    const acao = inativas ? "Apagar fichas inativas" : "Apagar ficha ativa";

    async function apagarFicha() {
        if (!window.confirm(`${acao} do aluno #${alunoId}?`)) return;

        setMensagem("");
        setEnviando(true);

        try {
            const ficha = await axios.get(`/personal/fichas/${alunoId}`, {
                validateStatus: (status) => [200, 400].includes(status),
            });
            const alunoVinculado = ficha.status === 200
                ? ficha.data.aluno_id === alunoId
                : inativas && ficha.data.erro === "Esse aluno nao tem ficha";

            if (alunoVinculado) {
                const rota = inativas ? "deletarinativas" : "deletar";
                const resposta = await axios.delete(`/personal/${rota}/${alunoId}`);
                setMensagem(resposta.data.sucesso);
                if (aoApagar) aoApagar();
            } else {
                setMensagem(ficha.data.erro);
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro);
            } else {
                setMensagem(error.message);
            }
        }

        setEnviando(false);
    }

    return (
        <div>
            <button className="botao-perigo" type="button" onClick={apagarFicha} disabled={enviando}>{enviando ? "Apagando…" : acao}</button>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
        </div>
    );
}

export default ApagarFicha;
