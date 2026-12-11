import axios from "axios";
import { useState } from "react";
import SeletorPlano from "../SeletorPlano.jsx";

function RenovarPlano({ usuario, renovando, setRenovando, aoRenovar, aoCancelar }) {
    const [escolha, setEscolha] = useState("");
    const [erroPlano, setErroPlano] = useState(false);
    const [mensagem, setMensagem] = useState("");

    async function renovarPlano(e) {
        e.preventDefault();

        setMensagem("");
        if (!escolha) {
            setErroPlano(true);
            e.currentTarget.querySelector('[name="escolha"]').focus();
            return;
        }
        setRenovando(true);

        try {
            const resposta = await axios.post(`/planos/renovar/${usuario.id}`, { escolha });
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
        <form className="renovar formulario" onSubmit={renovarPlano}>
            <fieldset disabled={renovando}>
                <legend>Renovar plano de {usuario.nome}</legend>
                <SeletorPlano
                    escolha={escolha}
                    aoEscolher={(plano) => {
                        setEscolha(plano);
                        setErroPlano(false);
                    }}
                    erro={erroPlano}
                />
                <div className="grupo-botoes">
                    <button type="submit">{renovando ? "Renovando…" : "Renovar"}</button>
                    <button className="botao-secundario" type="button" onClick={aoCancelar}>Cancelar</button>
                </div>
            </fieldset>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
        </form>
    );
}

export default RenovarPlano;
