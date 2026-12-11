import CadastrarUsuario from "./CadastrarUsuario.jsx";
import CadastroPersonal from "./CadastroPersonal.jsx";
import ListarUsuarios from "./ListarUsuarios.jsx";

const DashboardAdmin = () => (
    <>
        <h1>Dashboard do admin</h1>
        <CadastrarUsuario />
        <CadastroPersonal />
        <ListarUsuarios />
    </>
)

export default DashboardAdmin;
