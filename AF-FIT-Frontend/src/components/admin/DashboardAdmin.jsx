import CadastrarUsuario from "./CadastrarUsuario.jsx";
import CadastroPersonal from "./CadastroPersonal.jsx";
import ListarUsuarios from "./ListarUsuarios.jsx";
import { CabecalhoPagina, Icone } from "../Interface.jsx";

function DashboardAdmin({ pagina }) {
    return (
        <>
            {pagina === "usuarios" && (
                <CabecalhoPagina titulo="Gestão de usuários">
                    <a className="botao" href="#novo-usuario"><Icone nome="mais" />Cadastrar usuário</a>
                </CabecalhoPagina>
            )}
            {pagina === "novo-usuario" && <CabecalhoPagina titulo="Cadastrar usuário" descricao="Crie a conta do aluno e selecione o plano inicial." />}
            {pagina === "novo-personal" && <CabecalhoPagina titulo="Cadastrar personal" descricao="Crie uma conta para um profissional da academia." icone="peso" />}

            <div hidden={pagina !== "usuarios"}><ListarUsuarios visivel={pagina === "usuarios"} /></div>
            <div hidden={pagina !== "novo-usuario"}><CadastrarUsuario /></div>
            <div hidden={pagina !== "novo-personal"}><CadastroPersonal /></div>
        </>
    );
}

export default DashboardAdmin;
