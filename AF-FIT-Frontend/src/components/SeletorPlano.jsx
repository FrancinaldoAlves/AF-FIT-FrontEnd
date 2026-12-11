import { useId } from "react";
import { planosDisponiveis } from "../planos.js";
import BeneficiosPlano from "./BeneficiosPlano.jsx";

function SeletorPlano({ escolha, aoEscolher, erro, desabilitado }) {
    const id = useId();

    return (
        <fieldset className="seletor-plano" disabled={desabilitado} aria-describedby={erro ? `${id}-ajuda ${id}-erro` : `${id}-ajuda`}>
            <legend>Plano</legend>
            <p id={`${id}-ajuda`} className="texto-secundario">Selecione um plano.</p>
            <ul className="grade-planos" role="list">
                {planosDisponiveis.map(({ nome, beneficios }, indice) => (
                    <li key={nome} className="opcao-plano">
                        <label>
                            <input
                                type="checkbox"
                                name="escolha"
                                value={nome}
                                checked={escolha === nome}
                                aria-describedby={`${id}-beneficios-${indice}`}
                                onChange={(evento) => aoEscolher(evento.target.checked ? nome : "")}
                            />
                            <strong>{nome}</strong>
                        </label>
                        <BeneficiosPlano beneficios={beneficios} id={`${id}-beneficios-${indice}`} />
                    </li>
                ))}
            </ul>
            {erro && <p id={`${id}-erro`} className="erro-plano" role="alert">Selecione um plano para continuar.</p>}
        </fieldset>
    );
}

export default SeletorPlano;
