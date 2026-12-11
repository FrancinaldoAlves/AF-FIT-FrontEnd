import axios from "axios";
import { useState } from "react";

function CadastrarAluno({ alunoId, aoVincular }) {
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function vincularAluno() {
        setMensagem("");
        setEnviando(true);

        try {
            const resposta = await axios.post(`/personal/cadastrar/${alunoId}`);
            setMensagem(resposta.data.sucesso);
            aoVincular();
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
            <button className="botao-secundario" type="button" onClick={vincularAluno} disabled={enviando}>{enviando ? "Vinculando…" : "Vincular aluno"}</button>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
        </div>
    );
}

export default CadastrarAluno;
