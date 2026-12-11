import axios from "axios";
import { useEffect, useState } from "react";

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
                    setMensagem(error.response.data.erro);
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
            {ficha && (
                <>
                    <h3>{ficha.nome}</h3>
                    {ficha.dias.length === 0 && <p>A ficha ainda não tem dias de treino.</p>}
                    {ficha.dias.map((dia) => (
                        <section key={dia.id}>
                            <h4>Dia {dia.dia} · {dia.nome}</h4>
                            {dia.exercicios.length === 0 && <p>Sem exercícios cadastrados.</p>}
                            <ul>
                                {dia.exercicios.map((exercicio) => (
                                    <li key={exercicio.id}>
                                        {exercicio.nome} · {exercicio.series} séries de {exercicio.repeticoes} repetições
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </>
            )}
        </section>
    );
}

export default Ficha;
