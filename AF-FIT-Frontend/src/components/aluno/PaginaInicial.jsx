import { Fragment, useState } from "react";
import Plano from "./plano.jsx";
import Ficha from "./ficha.jsx";
import EditarSenha from "./editarSenha.jsx";
import { CabecalhoPagina } from "../Interface.jsx";
import "./Aluno.css";

function PaginaInicial({ pagina, atualizarPerfil }) {
    const [atualizacao, setAtualizacao] = useState(0);

    async function confirmarAluno() {
        const perfil = await atualizarPerfil();
        if (perfil !== "aluno") return false;

        setAtualizacao((anterior) => anterior + 1);
        return true;
    }

    return (
        <>
            {pagina === "senha" && <CabecalhoPagina titulo="Alterar senha" descricao="Confirme sua senha atual para cadastrar uma nova." icone="chave" />}

            <Fragment key={atualizacao}>
                <Plano pagina={pagina} />
                <div hidden={pagina !== "inicio" && pagina !== "treino"}><Ficha mostrarDias={pagina === "treino"} /></div>
            </Fragment>
            <div hidden={pagina !== "senha"}><EditarSenha confirmarAluno={confirmarAluno} /></div>
        </>
    );
}

export default PaginaInicial;
