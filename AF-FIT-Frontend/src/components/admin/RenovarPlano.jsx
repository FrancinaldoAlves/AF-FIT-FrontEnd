import axios from "axios";
import { useState } from "react";

function RenovarPlano({ usuario, renovando, setRenovando, aoRenovar, aoCancelar }) {
    const [escolha, setEscolha] = useState("");
    const [mensagem, setMensagem] = useState("");

    async function renovarPlano(e) {
        e.preventDefault();

        const plano = escolha.trim();
        if (!plano) {
            setMensagem("Informe o plano para renovar.");
            return;
        }

        setMensagem("");
        setRenovando(true);

        try {
            const resposta = await axios.post(`/planos/renovar/${usuario.id}`, { escolha: plano });
            aoRenovar(usuario, resposta.data.sucesso);
        } catch (error) {
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro);
            } else {
                setMensagem(error.message);
            }
        } finally {
            setRenovando(false);
        }
    }

    return (
        <form onSubmit={renovarPlano}>
            <fieldset disabled={renovando}>
                <legend>Renovar plano de {usuario.nome}</legend>
                <label htmlFor="renovar-plano-escolha">Plano</label>
                <input id="renovar-plano-escolha" value={escolha} onChange={(e) => setEscolha(e.target.value)} maxLength={50} />
                <button type="submit">Renovar</button>
                <button type="button" onClick={aoCancelar}>Cancelar</button>
            </fieldset>
            {mensagem && <p role="status">{mensagem}</p>}
        </form>
    );
}

export default RenovarPlano;
