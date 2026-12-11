import axios from "axios";
import { useEffect, useState } from "react";
import { planosDisponiveis } from "../../planos.js";
import BeneficiosPlano from "../BeneficiosPlano.jsx";
import { Icone } from "../Interface.jsx";

function Plano({ pagina }) {
    const [plano, setPlano] = useState({ nome: "", mensagem: "Carregando plano…" });

    useEffect(() => {
        let ignorarResposta = false;

        async function buscarPlano() {
            try {
                const { data } = await axios.get("/aluno/plano");
                if (ignorarResposta) return;

                const nome = typeof data?.sucesso === "string"
                    ? data.sucesso.replace(/^Seu plano:\s*/i, "").trim().replace(/^Mediado$/i, "Mediano")
                    : "";
                setPlano({ nome, mensagem: data?.erro ?? "Plano atual indisponível." });
            } catch (error) {
                if (!ignorarResposta) {
                    setPlano({ nome: "", mensagem: error.response?.data?.erro ?? "Não foi possível carregar o plano atual." });
                }
            }
        }

        buscarPlano();
        return () => {
            ignorarResposta = true;
        };
    }, []);

    if (pagina !== "inicio" && pagina !== "plano") return null;

    const atual = planosDisponiveis.find(({ nome }) => nome.localeCompare(plano.nome, "pt-BR", { sensitivity: "base" }) === 0);
    const nome = atual?.nome ?? plano.nome;

    if (pagina === "inicio") {
        return (
            <a href="#plano" className="aluno-plano-resumo">
                <span className="aluno-plano-icone"><Icone nome="plano" /></span>
                <span className="aluno-plano-resumo-texto">
                    <span className="aluno-plano-rotulo">Plano atual</span>
                    <strong role="status">{nome || plano.mensagem}</strong>
                </span>
                <Icone nome="seta" />
            </a>
        );
    }

    return (
        <div className="area-planos">
            <section className="plano-atual" aria-labelledby="plano-atual-titulo">
                <div className="plano-atual-cabecalho">
                    <span className="aluno-plano-icone"><Icone nome="plano" /></span>
                    <div>
                        <h1 id="plano-atual-titulo" className="aluno-plano-rotulo">Plano atual</h1>
                        <p className={nome ? "plano-atual-nome" : "plano-atual-mensagem"} role="status">{nome || plano.mensagem}</p>
                    </div>
                </div>
                {atual && <BeneficiosPlano beneficios={atual.beneficios} />}
            </section>
            <section className="catalogo-planos" aria-labelledby="planos-disponiveis-titulo">
                <h2 id="planos-disponiveis-titulo">{atual ? "Outros planos" : "Planos disponíveis"}</h2>
                <ul className="grade-planos" role="list">
                    {planosDisponiveis.filter((item) => item !== atual).map(({ nome, beneficios }) => (
                        <li className="cartao" key={nome}>
                            <h3>{nome}</h3>
                            <BeneficiosPlano beneficios={beneficios} />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default Plano;
