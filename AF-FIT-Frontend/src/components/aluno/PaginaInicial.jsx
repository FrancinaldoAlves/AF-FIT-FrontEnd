import { Fragment, useState } from "react";
import Plano from "./plano.jsx";
import Ficha from "./ficha.jsx";
import EditarSenha from "./editarSenha.jsx";

function PaginaInicial({ atualizarPerfil }) {
    const [atualizacao, setAtualizacao] = useState(0);

    async function confirmarAluno() {
        const perfil = await atualizarPerfil();
        if (perfil !== "aluno") return false;

        setAtualizacao((anterior) => anterior + 1);
        return true;
    }

    return (
        <main>
            <h1>Dashboard do aluno</h1>
            <Fragment key={atualizacao}>
                <Plano />
                <Ficha />
            </Fragment>
            <EditarSenha confirmarAluno={confirmarAluno} />
        </main>
    );
}

export default PaginaInicial;
