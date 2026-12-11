import "./App.css";

import axios from "axios";
import { useEffect, useState } from "react";
import Login from "./components/Login.jsx";
import DashboardAdmin from "./components/admin/DashboardAdmin.jsx";
import DashboardAluno from "./components/aluno/PaginaInicial.jsx";
import DashboardPersonal from "./components/personal/Pagina_inicial.jsx";
import { Marca, Painel } from "./components/Interface.jsx";

async function identificarPerfil() {
    const opcoes = { validateStatus: (status) => [200, 401, 403].includes(status) };
    const admin = await axios.get("/admin/dashboard", opcoes);

    if (admin.status === 401) return null;
    if (admin.data.sucesso) return "admin";

    const aluno = await axios.get("/aluno/principal", opcoes);
    if (aluno.data.sucesso) return "aluno";

    const personal = await axios.get("/personal/princiapl", opcoes);
    if (personal.data.sucesso) return "personal";

    return null;
}

function App() {
    const [perfil, setPerfil] = useState("verificando");
    const [saindo, setSaindo] = useState(false);
    const [mensagem, setMensagem] = useState("");

    useEffect(() => {
        let ignorarResposta = false;

        async function verificarSessao() {
            try {
                const perfilDaSessao = await identificarPerfil();
                if (!ignorarResposta) setPerfil(perfilDaSessao);
            } catch {
                if (!ignorarResposta) setPerfil(null);
            }
        }

        verificarSessao();
        return () => {
            ignorarResposta = true;
        };
    }, []);

    async function abrirDashboard() {
        const perfilDaSessao = await identificarPerfil();
        if (!perfilDaSessao) {
            throw new Error("O Flask não confirmou uma sessão com acesso a um dashboard.");
        }
        setPerfil(perfilDaSessao);
        return perfilDaSessao;
    }

    async function sair() {
        setSaindo(true);
        setMensagem("");

        try {
            await axios.get("/logout");
            setPerfil(null);
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setPerfil(null);
            } else if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro);
            } else {
                setMensagem(error.message);
            }
        }

        setSaindo(false);
    }

    if (perfil === "verificando") {
        return <main className="tela-carregando"><Marca /><p role="status">Verificando sessão…</p></main>;
    }
    if (!perfil) return <Login irParaDashboard={abrirDashboard} />;

    return (
        <Painel key={perfil} perfil={perfil} sair={sair} saindo={saindo} mensagem={mensagem}>
            {(pagina) => {
                if (perfil === "admin") return <DashboardAdmin pagina={pagina} />;
                if (perfil === "aluno") return <DashboardAluno pagina={pagina} atualizarPerfil={abrirDashboard} />;
                return <DashboardPersonal pagina={pagina} />;
            }}
        </Painel>
    );
}

export default App;
