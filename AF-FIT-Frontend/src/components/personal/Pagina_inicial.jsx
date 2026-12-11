import { useState } from "react";
import CadastrarAluno from "./CadastrarAluno.jsx";
import PaginaFichas from "./PaginaFichas.jsx";
import CriarFichas from "./CriarFichas.jsx";
import ApagarFicha from "./ApagarFicha.jsx";
import { CabecalhoPagina, Icone } from "../Interface.jsx";

function PaginaInicial({ pagina }) {
    const [idDigitado, setIdDigitado] = useState("");
    const [alunoId, setAlunoId] = useState(null);
    const [atualizacao, setAtualizacao] = useState(0);

    function selecionarAluno(e) {
        e.preventDefault();
        setAlunoId(Number(idDigitado));
        atualizarFicha();
        window.location.hash = "ficha";
    }

    function atualizarFicha() {
        setAtualizacao((anterior) => anterior + 1);
    }

    return (
        <>
            {pagina === "alunos" && (
                <>
                    <CabecalhoPagina titulo="Meus alunos" descricao="Selecione um aluno para consultar ou preparar seu treino." destaque />
                    <section className="cartao cartao-formulario">
                        <span className="emblema"><Icone nome="usuarios" /></span>
                        <h2>Selecionar aluno</h2>
                        <form className="formulario" onSubmit={selecionarAluno}>
                            <div className="campo">
                                <label htmlFor="personal-aluno-id">ID do aluno</label>
                                <input id="personal-aluno-id" type="number" min="1" value={idDigitado} onChange={(e) => setIdDigitado(e.target.value)} required />
                            </div>
                            <button type="submit">Selecionar aluno<Icone nome="seta" /></button>
                        </form>
                    </section>
                </>
            )}
            {pagina === "ficha" && <CabecalhoPagina titulo="Ficha ativa" descricao={alunoId === null ? undefined : `Aluno #${alunoId}`} icone="ficha" />}
            {pagina === "criar-ficha" && <CabecalhoPagina titulo="Criar ficha" descricao={alunoId === null ? undefined : `Aluno #${alunoId}`} icone="mais" />}

            {pagina !== "alunos" && alunoId === null && (
                <section className="cartao estado-vazio">
                    <span className="emblema"><Icone nome="usuarios" /></span>
                    <h2>Selecione um aluno</h2>
                    <a className="botao" href="#alunos">Ir para Meus alunos<Icone nome="seta" /></a>
                </section>
            )}
            {alunoId !== null && (
                <div key={alunoId}>
                    <div hidden={pagina !== "ficha"} className="grade-ficha">
                        <PaginaFichas key={atualizacao} alunoId={alunoId} />
                        <aside className="cartao acoes-aluno">
                            <h2>Ações do aluno</h2>
                            <a className="botao" href="#criar-ficha"><Icone nome="mais" />Criar ficha</a>
                            <CadastrarAluno alunoId={alunoId} aoVincular={atualizarFicha} />
                            <ApagarFicha alunoId={alunoId} aoApagar={atualizarFicha} />
                            <ApagarFicha alunoId={alunoId} inativas />
                        </aside>
                    </div>
                    <div hidden={pagina !== "criar-ficha"}><CriarFichas alunoId={alunoId} aoCriar={atualizarFicha} /></div>
                </div>
            )}
        </>
    );
}

export default PaginaInicial;
