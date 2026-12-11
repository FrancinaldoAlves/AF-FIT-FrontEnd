import axios from "axios";
import { useEffect, useState } from "react";
import { Icone } from "../Interface.jsx";

function Treino({ ficha, mostrarDias }) {
    const [diaSelecionado, setDiaSelecionado] = useState("");
    const dias = [...ficha.dias].sort((a, b) => a.dia - b.dia);
    const treino = dias.find((dia) => String(dia.id) === diaSelecionado) ?? dias[0];
    const exercicios = treino?.exercicios ?? [];

    return (
        <>
            {mostrarDias && (
                <div className="aluno-dias">
                    <div><h1>Meus treinos</h1><p>{ficha.nome}</p></div>
                    {dias.length > 0 && (
                        <div className="campo">
                            <label htmlFor="dia-ficha">Dia da ficha</label>
                            <select id="dia-ficha" value={treino.id} onChange={(evento) => setDiaSelecionado(evento.target.value)}>
                                {dias.map((dia) => <option key={dia.id} value={dia.id}>Dia {dia.dia} · {dia.nome}</option>)}
                            </select>
                        </div>
                    )}
                </div>
            )}

            {treino ? (
                <div className="aluno-treino">
                    <section className="aluno-cartao-treino" aria-labelledby="treino-titulo">
                        <p>Minha ficha · Dia {treino.dia}</p>
                        {mostrarDias ? <h2 id="treino-titulo">{treino.nome}</h2> : <h1 id="treino-titulo">{treino.nome}</h1>}
                        <div className="aluno-treino-detalhes">
                            <span>{exercicios.length} {exercicios.length === 1 ? "exercício" : "exercícios"}</span>
                            <span>{dias.length} {dias.length === 1 ? "dia" : "dias"} na ficha</span>
                        </div>
                    </section>

                    <section className="aluno-exercicios" aria-labelledby="exercicios-titulo">
                        <h2 id="exercicios-titulo">Exercícios</h2>
                        {exercicios.length === 0 ? <p className="mensagem">Sem exercícios cadastrados.</p> : (
                            <ul role="list">
                                {exercicios.map(({ id, nome, series, repeticoes }) => (
                                    <li key={id} className="aluno-exercicio">
                                        <div className="aluno-exercicio-dados">
                                            <strong>{nome}</strong>
                                            <span>{series} {series === 1 ? "série" : "séries"} × {repeticoes} rep.</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            ) : (
                <section className="cartao estado-vazio">
                    {mostrarDias ? <h2>Ficha de treino</h2> : <h1>Minha ficha de treino</h1>}
                    <p className="texto-secundario">A ficha ainda não tem dias de treino.</p>
                </section>
            )}
        </>
    );
}

function Ficha({ mostrarDias }) {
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

    if (ficha) return <Treino ficha={ficha} mostrarDias={mostrarDias} />;

    return (
        <section className="cartao estado-vazio">
            <span className="emblema"><Icone nome="peso" /></span>
            <h1>Minha ficha de treino</h1>
            <p className="texto-secundario" role="status">{mensagem}</p>
        </section>
    );
}

export default Ficha;
