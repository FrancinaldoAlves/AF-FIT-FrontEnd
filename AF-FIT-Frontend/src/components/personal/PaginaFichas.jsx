import axios from "axios";
import { useEffect, useState } from "react";
import ConteudoFicha from "../ConteudoFicha.jsx";

function PaginaFichas({ alunoId }) {
    const [ficha, setFicha] = useState(null);
    const [mensagem, setMensagem] = useState("Carregando ficha…");

    useEffect(() => {
        let ignorarResposta = false;

        async function buscarFicha() {
            try {
                const resposta = await axios.get(`/personal/fichas/${alunoId}`);
                if (!ignorarResposta) {
                    if (resposta.data.erro) {
                        setMensagem(resposta.data.erro);
                    } else {
                        setFicha(resposta.data);
                        setMensagem("");
                    }
                }
            } catch (error) {
                if (!ignorarResposta) {
                    if (error.response && error.response.data && error.response.data.erro) {
                        setMensagem(error.response.data.erro);
                    } else {
                        setMensagem(error.message);
                    }
                }
            }
        }

        buscarFicha();
        return () => {
            ignorarResposta = true;
        };
    }, [alunoId]);

    return (
        <section className="cartao cartao-ficha">
            <h2>Treino cadastrado</h2>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
            {ficha && <ConteudoFicha ficha={ficha} />}
        </section>
    );
}

export default PaginaFichas;
