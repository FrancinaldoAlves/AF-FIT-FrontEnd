import axios from "axios";
import { useEffect, useState } from "react";
import ConteudoFicha from "../ConteudoFicha.jsx";

function Ficha() {
    const [ficha, setFicha] = useState(null);
    const [mensagem, setMensagem] = useState("Carregando ficha…");

    useEffect(() => {
        let ignorarResposta = false;

        async function buscarFicha() {
            try {
                const resposta = await axios.get("/aluno/ficha");
                if (!ignorarResposta) {
                    setFicha(resposta.data);
                    setMensagem("");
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
    }, []);

    return (
        <section>
            <h2>Minha ficha de treino</h2>
            {mensagem && <p role="status">{mensagem}</p>}
            {ficha && <ConteudoFicha ficha={ficha} />}
        </section>
    );
}

export default Ficha;
