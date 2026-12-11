import axios from "axios";
import { useEffect, useState } from "react";
import RenovarPlano from "./RenovarPlano.jsx";
import { Icone } from "../Interface.jsx";

function dadosDaLista(usuario) {
    return { id: usuario.id, nome: usuario.nome, email: usuario.email };
}

function ListarUsuarios({ visivel }) {
    const [nome, setNome] = useState("");
    const [consulta, setConsulta] = useState({ nome: "" });
    const [usuarios, setUsuarios] = useState(null);
    const [mensagem, setMensagem] = useState("");
    const [buscando, setBuscando] = useState(true);
    const [grupo, setGrupo] = useState("planos_ativos");
    const [usuarioParaRenovar, setUsuarioParaRenovar] = useState(null);
    const [renovando, setRenovando] = useState(false);
    const podeBuscar = !buscando && !renovando;

    useEffect(() => {
        if (!visivel || renovando) return;
        let ignorarResposta = false;

        async function buscarUsuarios() {
            try {
                const resposta = await axios.get("/admin/listarusuarios", { params: consulta });
                if (ignorarResposta) return;
                const lista = resposta.data[0];
                setUsuarios({
                    planos_ativos: lista.planos_ativos.map(dadosDaLista),
                    planos_inativos: lista.planos_inativos.map(dadosDaLista),
                });
            } catch (error) {
                if (ignorarResposta) return;
                setUsuarios(null);
                if (error.response && error.response.data && error.response.data.erro) {
                    setMensagem(error.response.data.erro);
                } else {
                    setMensagem(error.message);
                }
            } finally {
                if (!ignorarResposta) setBuscando(false);
            }
        }

        buscarUsuarios();
        return () => { ignorarResposta = true; };
    }, [consulta, visivel, renovando]);

    function enviarBusca(e) {
        e.preventDefault();
        setBuscando(true);
        setMensagem("");
        setUsuarioParaRenovar(null);
        setUsuarios(null);
        setConsulta({ nome: nome.trim() });
    }

    function atualizarPlano(usuario, mensagemDoFlask) {
        setUsuarios((lista) => {
            if (!lista) return lista;
            return {
                planos_ativos: [...lista.planos_ativos.filter((item) => item.id !== usuario.id), usuario],
                planos_inativos: lista.planos_inativos.filter((item) => item.id !== usuario.id),
            };
        });
        setUsuarioParaRenovar(null);
        setMensagem(mensagemDoFlask);
    }

    return (
        <section className="cartao diretorio" aria-busy={buscando}>
            <div className="diretorio-cabecalho">
                <div className="titulo-cartao"><span className="emblema"><Icone nome="usuarios" /></span><div><h2>Diretório de alunos</h2><p className="texto-secundario">Pesquise pelo nome ou filtre pela situação do plano.</p></div></div>
                <form className="busca" onSubmit={enviarBusca}>
                    <label htmlFor="busca-nome" className="somente-leitor">Nome do aluno</label>
                    <div className="campo-com-icone"><Icone nome="lupa" /><input id="busca-nome" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} /></div>
                    <button type="submit" disabled={!podeBuscar}>Buscar</button>
                </form>
            </div>
            <div className="filtros" aria-label="Situação do plano">
                {[["planos_ativos", "Planos ativos"], ["planos_inativos", "Planos inativos"]].map(([id, rotulo]) => (
                    <button key={id} className="filtro" type="button" aria-pressed={grupo === id} onClick={() => setGrupo(id)}>
                        {rotulo}{usuarios && <span>{usuarios[id].length}</span>}
                    </button>
                ))}
            </div>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
            {buscando && <div className="estado-vazio" role="status"><span className="emblema"><Icone nome="usuarios" /></span><p>Carregando usuários…</p></div>}

            {usuarios && (
                usuarios[grupo].length === 0 ? (
                    <div className="estado-vazio"><span className="emblema"><Icone nome="usuarios" /></span><h3>Nenhum aluno com plano {grupo === "planos_ativos" ? "ativo" : "inativo"}.</h3></div>
                ) : (
                    <ul className="lista-usuarios">
                        {usuarios[grupo].map((usuario) => (
                            <li key={usuario.id}>
                                <div className="usuario-linha">
                                    <span className="avatar" aria-hidden="true">{usuario.nome.trim().split(/\s+/).slice(0, 2).map((parte) => parte.charAt(0)).join("")}</span>
                                    <div className="usuario-dados">
                                        <strong>{usuario.nome}</strong>
                                        <span>{usuario.email}</span>
                                        <span>ID #{usuario.id}</span>
                                    </div>
                                    <span className={`estado ${grupo === "planos_ativos" ? "estado-ativo" : "estado-inativo"}`}>{grupo === "planos_ativos" ? "Ativo" : "Inativo"}</span>
                                    {grupo === "planos_inativos" && usuarioParaRenovar !== usuario.id && (
                                        <button className="botao-secundario" type="button" disabled={renovando} onClick={() => setUsuarioParaRenovar(usuario.id)}>Renovar plano</button>
                                    )}
                                </div>
                                {grupo === "planos_inativos" && usuarioParaRenovar === usuario.id && (
                                    <RenovarPlano
                                        usuario={usuario}
                                        renovando={renovando}
                                        setRenovando={setRenovando}
                                        aoRenovar={atualizarPlano}
                                        aoCancelar={() => setUsuarioParaRenovar(null)}
                                    />
                                )}
                            </li>
                        ))}
                    </ul>
                )
            )}
        </section>
    );
}

export default ListarUsuarios;
