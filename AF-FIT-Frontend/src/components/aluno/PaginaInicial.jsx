import Plano from "./plano.jsx";
import Ficha from "./ficha.jsx";
import EditarSenha from "./editarSenha.jsx";

function PaginaInicial() {
    return (
        <main>
            <h1>Dashboard do aluno</h1>
            <Plano />
            <Ficha />
            <EditarSenha />
        </main>
    );
}

export default PaginaInicial;
