import axios from "axios";
import { useState } from "react";
import RenovarPlano from "./RenovarPlano.jsx";

function dadosDaLista(usuario) {
    return { id: usuario.id, nome: usuario.nome, email: usuario.email };
}

function ListarUsuarios() {
    const [nome, setNome] = useState("");
    const [usuarios, setUsuarios] = useState(null);
    const [mensagem, setMensagem] = useState("");
    const [buscando, setBuscando] = useState(false);
    const [usuarioParaRenovar, setUsuarioParaRenovar] = useState(null);
    const [renovando, setRenovando] = useState(false);
    const podeBuscar = !buscando && !renovando;

    async function buscarUsuarios(e) {
        e.preventDefault();
        setBuscando(true);
        setMensagem("");
        setUsuarioParaRenovar(null);
        setUsuarios(null);

        try {
            const resposta = await axios.get("/admin/listarusuarios", {
                params: { nome: nome.trim() },
            });

            const lista = resposta.data[0];
            setUsuarios({
                planos_ativos: lista.planos_ativos.map(dadosDaLista),
                planos_inativos: lista.planos_inativos.map(dadosDaLista),
            });
        } catch (error) {
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro);
            } else {
                setMensagem(error.message);
            }
        }

        setBuscando(false);
    }

    function atualizarPlano(usuario, mensagemDoFlask) {
        setUsuarios((lista) => ({
            planos_ativos: [...lista.planos_ativos, usuario],
            planos_inativos: lista.planos_inativos.filter((item) => item.id !== usuario.id),
        }));
        setUsuarioParaRenovar(null);
        setMensagem(mensagemDoFlask);
    }

    return (
        <section>
            <h2>Listar usuários</h2>
            <form onSubmit={buscarUsuarios}>
                <label htmlFor="busca-nome">Nome (opcional)</label>
                <input id="busca-nome" value={nome} onChange={(e) => setNome(e.target.value)} />
                <button type="submit" disabled={!podeBuscar}>Buscar</button>
            </form>
            <p role="status">{mensagem}</p>

            {usuarios && (
                <>
                    <h3>Planos ativos</h3>
                    {usuarios.planos_ativos.length === 0 && <p>Nenhum aluno com plano ativo.</p>}
                    <ul>
                        {usuarios.planos_ativos.map((usuario) => (
                            <li key={usuario.id}>{usuario.nome} · {usuario.email}</li>
                        ))}
                    </ul>

                    <h3>Planos inativos</h3>
                    {usuarios.planos_inativos.length === 0 && <p>Nenhum aluno com plano inativo.</p>}
                    <ul>
                        {usuarios.planos_inativos.map((usuario) => (
                            <li key={usuario.id}>
                                {usuario.nome} · {usuario.email}{" "}
                                {usuarioParaRenovar === usuario.id ? (
                                    <RenovarPlano
                                        usuario={usuario}
                                        renovando={renovando}
                                        setRenovando={setRenovando}
                                        aoRenovar={atualizarPlano}
                                        aoCancelar={() => setUsuarioParaRenovar(null)}
                                    />
                                ) : (
                                    <button type="button" disabled={renovando} onClick={() => setUsuarioParaRenovar(usuario.id)}>Renovar plano</button>
                                )}
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}

export default ListarUsuarios;
