import axios from "axios";
import { useState } from "react";
import { Icone, Marca } from "./Interface.jsx";

function Login({ irParaDashboard }) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);

    async function entrar(evento) {
        evento.preventDefault();
        setEnviando(true);
        setMensagem("");
        try {
            await axios.post("/login", { email, senha });
            await irParaDashboard();
        } catch (error) {
            setSenha("");
            setMensagem(error.response?.data?.erro ?? error.message);
        } finally {
            setEnviando(false);
        }
    }
    return (
        <main className="login-tela" aria-labelledby="login-titulo">
            <div className="login-cartao">
                <div className="login-marca" aria-hidden="true"><Marca /></div>
                <h1 id="login-titulo">Entrar na AF FIT</h1>
                <form className="formulario login-formulario" onSubmit={entrar}>
                    <div className="campo">
                        <label htmlFor="login-email">E-mail</label>
                        <input id="login-email" type="email" autoComplete="username" required placeholder="seu@email.com" value={email} onChange={(evento) => setEmail(evento.target.value)} />
                    </div>
                    <div className="campo">
                        <label htmlFor="login-senha">Senha</label>
                        <div className="campo-senha">
                            <input id="login-senha" type={mostrarSenha ? "text" : "password"} autoComplete="current-password" required placeholder="Sua senha" value={senha} onChange={(evento) => setSenha(evento.target.value)} />
                            <button className="botao-icone" type="button" aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"} onClick={() => setMostrarSenha(!mostrarSenha)}><Icone nome={mostrarSenha ? "fecharOlho" : "olho"} /></button>
                        </div>
                    </div>
                    {mensagem && <p className="mensagem mensagem-erro" role="status">{mensagem}</p>}
                    <button type="submit" disabled={enviando}>{enviando ? "Entrando…" : "Entrar"}<Icone nome="seta" /></button>
                </form>
            </div>
        </main>
    );
}

export default Login;
