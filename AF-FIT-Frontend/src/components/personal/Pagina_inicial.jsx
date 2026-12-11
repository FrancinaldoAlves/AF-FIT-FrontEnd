import { useState } from "react";
import CadastrarAluno from "./CadastrarAluno.jsx";
import PaginaFichas from "./PaginaFichas.jsx";
import CriarFichas from "./CriarFichas.jsx";
import ApagarFicha from "./ApagarFicha.jsx";

function PaginaInicial() {
    const [idDigitado, setIdDigitado] = useState("");
    const [alunoId, setAlunoId] = useState(null);
    const [atualizacao, setAtualizacao] = useState(0);

    function selecionarAluno(e) {
        e.preventDefault();
        setAlunoId(Number(idDigitado));
        atualizarFicha();
    }

    function atualizarFicha() {
        setAtualizacao((anterior) => anterior + 1);
    }

    return (
        <main>
            <h1>Dashboard do personal</h1>
            <form onSubmit={selecionarAluno}>
                <label htmlFor="personal-aluno-id">ID do aluno</label>
                <input id="personal-aluno-id" type="number" min="1" value={idDigitado} onChange={(e) => setIdDigitado(e.target.value)} required />
                <button type="submit">Selecionar aluno</button>
            </form>

            {alunoId !== null && (
                <section key={alunoId}>
                    <h2>Aluno #{alunoId}</h2>
                    <CadastrarAluno alunoId={alunoId} aoVincular={atualizarFicha} />
                    <PaginaFichas key={atualizacao} alunoId={alunoId} />
                    <CriarFichas alunoId={alunoId} aoCriar={atualizarFicha} />
                    <ApagarFicha alunoId={alunoId} aoApagar={atualizarFicha} />
                    <ApagarFicha alunoId={alunoId} inativas />
                </section>
            )}
        </main>
    );
}

export default PaginaInicial;
