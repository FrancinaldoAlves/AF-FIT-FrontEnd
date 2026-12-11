import axios from "axios";
import { useEffect, useState } from "react";

function Plano() {
    const [mensagem, setMensagem] = useState("Carregando plano…");

    useEffect(() => {
        let ignorarResposta = false;

        async function buscarPlano() {
            try {
                const resposta = await axios.get("/aluno/plano");
                if (!ignorarResposta) {
                    setMensagem(resposta.data.sucesso);
                }
            } catch (error) {
                if (!ignorarResposta) {
                    setMensagem(error.response.data.erro);
                }
            }
        }

        buscarPlano();
        return () => {
            ignorarResposta = true;
        };
    }, []);

    return (
        <section>
            <h2>Meu plano</h2>
            <p role="status">{mensagem}</p>
        </section>
    );
}

export default Plano;
