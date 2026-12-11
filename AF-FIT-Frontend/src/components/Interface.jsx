import { useEffect, useState } from "react";

const desenhos = {
    peso: "M6 7v10m12-10v10M3 9v6m18-6v6M6 12h12",
    usuarios: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8",
    pessoa: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20-10h-6m3-3v6M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
    ficha: "M9 5H6a2 2 0 0 0-2 2v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a2 2 0 0 0-2-2h-3m-6 8h6m-6 4h6M9 3h6v4H9z",
    plano: "M3 7h18v13H3zm0 5h18M8 16h3",
    chave: "M15 10a5 5 0 1 0-4.6-3L3 14.5V19h4v-3h3v-2.5l2.1-2.1M16 6h.01",
    seta: "M4 12h16m-6-6 6 6-6 6",
    sair: "M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5m5-14 5 5-5 5m5-5H9",
    lupa: "M16 16l4 4m-2-9a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    olho: "M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    fecharOlho: "m3 3 18 18M10.6 6.1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3 3.4M6.1 7.9A18 18 0 0 0 2 12s3.6 6 10 6c1 0 2-.2 3-.5",
    mais: "M12 5v14M5 12h14",
    inicio: "m3 10 9-7 9 7v10H3z",
    conta: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
    calendario: "M8 3v4m8-4v4M4 10h16m-1 10H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1Z",
};

export function Icone({ nome }) {
    return (
        <svg className="icone" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={desenhos[nome]} />
        </svg>
    );
}

export function Marca() {
    return <span className="marca"><span className="marca-simbolo"><Icone nome="peso" /></span><span>AF<span className="marca-fit">FIT</span></span></span>;
}

export function CabecalhoPagina({ titulo, descricao, icone, destaque = false, children }) {
    return (
        <header className={destaque ? "cabecalho-pagina destaque" : "cabecalho-pagina"}>
            <div className="cabecalho-texto">
                {icone && <span className="emblema"><Icone nome={icone} /></span>}
                <h1>{titulo}</h1>
                {descricao && <p>{descricao}</p>}
            </div>
            {children && <div className="cabecalho-acao">{children}</div>}
        </header>
    );
}

const perfis = {
    admin: { nome: "Administração", paginas: [
        { id: "usuarios", nome: "Usuários", icone: "usuarios" },
        { id: "novo-usuario", nome: "Cadastrar usuário", icone: "pessoa" },
        { id: "novo-personal", nome: "Cadastrar personal", icone: "peso" },
    ] },
    aluno: { nome: "Área do aluno", paginas: [
        { id: "inicio", nome: "Início", icone: "inicio" },
        { id: "treino", nome: "Treinos", icone: "peso" },
        { id: "plano", nome: "Plano", icone: "calendario" },
        { id: "senha", nome: "Conta", icone: "conta" },
    ] },
    personal: { nome: "Área do personal", paginas: [
        { id: "alunos", nome: "Meus alunos", icone: "usuarios" },
        { id: "ficha", nome: "Ficha ativa", icone: "ficha" },
        { id: "criar-ficha", nome: "Criar ficha", icone: "mais" },
    ] },
};

export function Painel({ perfil, sair, saindo, mensagem, children }) {
    const [pagina, setPagina] = useState(() => window.location.hash.slice(1));
    const { nome, paginas } = perfis[perfil];
    const atual = paginas.find((item) => item.id === pagina) ?? paginas[0];
    const aluno = perfil === "aluno";
    const menu = (
        <nav className="menu-painel" aria-label={nome}>
            {paginas.map((item) => (
                <a key={item.id} href={`#${item.id}`} aria-current={item.id === atual.id ? "page" : undefined}>
                    <Icone nome={item.icone} /><span>{item.nome}</span>
                </a>
            ))}
        </nav>
    );

    useEffect(() => {
        function atualizarPagina() {
            setPagina(window.location.hash.slice(1));
            window.scrollTo(0, 0);
        }

        window.addEventListener("hashchange", atualizarPagina);
        return () => window.removeEventListener("hashchange", atualizarPagina);
    }, []);

    useEffect(() => {
        document.title = `${atual.nome} · AF FIT`;
        return () => { document.title = "AF FIT"; };
    }, [atual.nome]);

    return (
        <div className={aluno ? "painel painel-aluno" : "painel"}>
            <a className="pular-conteudo" href="#conteudo" onClick={(evento) => {
                evento.preventDefault();
                document.getElementById("conteudo").focus();
            }}>Pular para o conteúdo</a>
            <header className="barra-superior">
                {aluno ? (
                    <div className="aluno-saudacao">
                        <span>AF FIT</span>
                        <p>{atual.id === "inicio" ? "Bom treino!" : nome}</p>
                    </div>
                ) : <div className="barra-marca"><Marca /></div>}
                {!aluno && menu}
                <button className="botao-discreto botao-sair" type="button" onClick={sair} disabled={saindo} aria-label={aluno ? (saindo ? "Saindo…" : "Sair da conta") : undefined} title={aluno ? "Sair da conta" : undefined}>
                    <Icone nome="sair" />{!aluno && (saindo ? "Saindo…" : "Sair")}
                </button>
            </header>
            <main id="conteudo" className="conteudo-painel" tabIndex={-1}>
                {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
                {children(atual.id)}
            </main>
            {aluno && menu}
        </div>
    );
}
