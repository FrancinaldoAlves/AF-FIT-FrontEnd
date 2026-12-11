import './App.css'

import axios from "axios";
import Login from "./components/Login.jsx";
import DashboardAdmin from "./components/admin/DashboardAdmin.jsx";
import { useEffect, useState } from "react";

function App() {
    const [tela, setTela] = useState("verificando");

    useEffect(() => {
        let ignorarResposta = false;

        async function verificarSessao() {
            let proximaTela;

            try {
                const resposta = await axios.get("/admin/dashboard");
                if (resposta.data.sucesso) {
                    proximaTela = "dashboard";
                } else {
                    proximaTela = "login";
                }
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

    if (tela === "verificando") {
        return <p>Verificando sessão…</p>;
    }

    if (tela === "dashboard") {
        return <DashboardAdmin />;
    }

    return <Login irParaDashboard={() => setTela("dashboard")} />;
}

export default App
