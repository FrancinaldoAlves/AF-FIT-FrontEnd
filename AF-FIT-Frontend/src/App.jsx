import './App.css'

import axios from "axios";
import Login from "./components/Login.jsx";
import DashboardAdmin from "./components/admin/DashboardAdmin.jsx";
import PaginaInicial from "./components/aluno/PaginaInicial.jsx";
import { useEffect, useState } from "react";

async function identificarDashboard() {
    const admin = await axios.get("/admin/dashboard");
    if (admin.data.sucesso) {
        return "dashboard";
    }

    const aluno = await axios.get("/aluno/principal");
    if (aluno.data.sucesso) {
        return "aluno";
    }

    throw new Error("O usuário não tem acesso a um dashboard.");
}

function App() {
    const [tela, setTela] = useState("verificando");

    useEffect(() => {
        let ignorarResposta = false;

        async function verificarSessao() {
            let proximaTela;

            try {
                proximaTela = await identificarDashboard();
            } catch {
                proximaTela = "login";
            }

            if (!ignorarResposta) {
                setTela(proximaTela);
            }
        }

        verificarSessao();

        return () => {
            ignorarResposta = true;
        };
    }, []);

    async function abrirDashboard() {
        const proximaTela = await identificarDashboard();
        setTela(proximaTela);
    }

    if (tela === "verificando") {
        return <p>Verificando sessão…</p>;
    }

    if (tela === "dashboard") {
        return <DashboardAdmin />;
    }

    if (tela === "aluno") {
        return <PaginaInicial />;
    }

    return <Login irParaDashboard={abrirDashboard} />;
}

export default App
