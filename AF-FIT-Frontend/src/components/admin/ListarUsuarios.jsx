import axios from "axios";
import { useState } from "react";

function dadosDaLista(usuario) {
    return { id: usuario.id, nome: usuario.nome, email: usuario.email };
}

function ListarUsuarios() {
    const [nome, setNome] = useState("");
    const [usuarios, setUsuarios] = useState(null);
    const [mensagem, setMensagem] = useState("");
    const [buscando, setBuscando] = useState(false);

    async function buscarUsuarios(e) {
        e.preventDefault();
        setBuscando(true);
        setMensagem("");
        setUsuarios(null);

        try {
            const resposta = await axios.get("/admin/listarusuarios", {
                params: { nome: nome.trim() },
            });

            if (resposta.data.erro) {
                setMensagem(resposta.data.erro);
            } else {
                const lista = resposta.data[0];
                setUsuarios({
                    planos_ativos: lista.planos_ativos.map(dadosDaLista),
                    planos_inativos: lista.planos_inativos.map(dadosDaLista),
                });
            }
        } catch (error) {
            setMensagem(error.response?.data?.erro);
        }

        setBuscando(false);
    }

    return (
        <section>
            <h2>Listar usuários</h2>
            <form onSubmit={buscarUsuarios}>
                <label htmlFor="busca-nome">Nome (opcional)</label>
                <input id="busca-nome" value={nome} onChange={(e) => setNome(e.target.value)} />
                <button type="submit" disabled={buscando}>Buscar</button>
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
                            <li key={usuario.id}>{usuario.nome} · {usuario.email}</li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}

export default ListarUsuarios;
