import axios from "axios";
import { useState } from "react";

function novoExercicio() {
    return { id: crypto.randomUUID(), nome: "", series: "", repeticoes: "" };
}

function novoDia() {
    return { id: crypto.randomUUID(), dia: "", nome: "", exercicios: [novoExercicio()] };
}

function numeroOuNulo(valor) {
    return valor === "" ? null : Number(valor);
}

function validarFicha(nome, dias) {
    if (!nome) return "Informe o nome da ficha.";
    if (nome.length > 150) return "O nome da ficha deve ter até 150 caracteres.";
    if (dias.length === 0) return "Adicione pelo menos um dia de treino.";

    for (const dia of dias) {
        const diaValido = Number.isInteger(dia.dia) && dia.dia >= 1 && dia.dia <= 7;
        if (!diaValido) return "Informe um dia de treino de 1 a 7.";
        if (!dia.nome) return "Informe o nome de cada treino.";
        if (dia.nome.length > 150) return "O nome do treino deve ter até 150 caracteres.";
        if (dia.exercicios.length === 0) return "Adicione pelo menos um exercício em cada treino.";

        const nomes = new Set();
        for (const exercicio of dia.exercicios) {
            if (!exercicio.nome) return "Informe o nome de cada exercício.";
            if (exercicio.nome.length > 150) return "O nome do exercício deve ter até 150 caracteres.";
            if (nomes.has(exercicio.nome)) return "O mesmo exercício não pode se repetir no mesmo treino.";
            nomes.add(exercicio.nome);

            for (const valor of [exercicio.series, exercicio.repeticoes]) {
                const valido = Number.isInteger(valor) && valor >= 1 && valor <= 2147483647;
                if (!valido) return "Informe séries e repetições como números inteiros positivos.";
            }
        }
    }

    return "";
}

function CriarFichas({ alunoId, aoCriar }) {
    const [nome, setNome] = useState("");
    const [dias, setDias] = useState(() => [novoDia()]);
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    function alterarDia(id, alteracao) {
        setDias((anteriores) => anteriores.map((dia) => {
            if (dia.id === id) {
                return { ...dia, ...alteracao };
            }
            return dia;
        }));
    }

    function alterarExercicio(dia, id, alteracao) {
        const exercicios = dia.exercicios.map((exercicio) => {
            if (exercicio.id === id) {
                return { ...exercicio, ...alteracao };
            }
            return exercicio;
        });
        alterarDia(dia.id, { exercicios });
    }

    async function criarFicha(e) {
        e.preventDefault();

        const nomeFicha = nome.trim();
        const dados = dias.map((dia) => ({
            dia: numeroOuNulo(dia.dia),
            nome: dia.nome.trim(),
            exercicios: dia.exercicios.map((exercicio) => ({
                nome: exercicio.nome.trim(),
                series: numeroOuNulo(exercicio.series),
                repeticoes: numeroOuNulo(exercicio.repeticoes),
            })),
        }));

        const erroValidacao = validarFicha(nomeFicha, dados);
        if (erroValidacao) {
            setMensagem(erroValidacao);
            return;
        }

        setMensagem("");
        setEnviando(true);

        try {
            const resposta = await axios.post(`/personal/fichas/${alunoId}`, { nome: nomeFicha, dados });
            if (resposta.data.sucesso) {
                setMensagem(resposta.data.sucesso);
                setNome("");
                setDias([novoDia()]);
                aoCriar();
            } else {
                setMensagem(resposta.data.erro);
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.erro) {
                setMensagem(error.response.data.erro);
            } else {
                setMensagem(error.message);
            }
        }

        setEnviando(false);
    }

    return (
        <section className="cartao editor-ficha">
            <h2>Dados da ficha de treino</h2>
            <form className="formulario" onSubmit={criarFicha} noValidate>
                <fieldset disabled={enviando}>
                    <legend>Nova ficha</legend>
                    <label htmlFor="personal-ficha-nome">Nome da ficha</label>
                    <input id="personal-ficha-nome" value={nome} onChange={(e) => setNome(e.target.value)} />

                    {dias.map((dia, indice) => (
                        <fieldset className="editor-dia" key={dia.id}>
                            <legend>Treino {indice + 1}</legend>
                            <label htmlFor={`dia-${dia.id}`}>Dia (1 a 7)</label>
                            <input id={`dia-${dia.id}`} type="number" value={dia.dia} onChange={(e) => alterarDia(dia.id, { dia: e.target.value })} />
                            <label htmlFor={`treino-${dia.id}`}>Nome do treino</label>
                            <input id={`treino-${dia.id}`} value={dia.nome} onChange={(e) => alterarDia(dia.id, { nome: e.target.value })} />

                            {dia.exercicios.map((exercicio, numero) => (
                                <fieldset className="editor-exercicio" key={exercicio.id}>
                                    <legend>Exercício {numero + 1}</legend>
                                    <label htmlFor={`exercicio-${exercicio.id}`}>Nome</label>
                                    <input id={`exercicio-${exercicio.id}`} value={exercicio.nome} onChange={(e) => alterarExercicio(dia, exercicio.id, { nome: e.target.value })} />
                                    <label htmlFor={`series-${exercicio.id}`}>Séries</label>
                                    <input id={`series-${exercicio.id}`} type="number" value={exercicio.series} onChange={(e) => alterarExercicio(dia, exercicio.id, { series: e.target.value })} />
                                    <label htmlFor={`repeticoes-${exercicio.id}`}>Repetições</label>
                                    <input id={`repeticoes-${exercicio.id}`} type="number" value={exercicio.repeticoes} onChange={(e) => alterarExercicio(dia, exercicio.id, { repeticoes: e.target.value })} />
                                    <button className="botao-perigo" type="button" onClick={() => alterarDia(dia.id, { exercicios: dia.exercicios.filter((item) => item.id !== exercicio.id) })}>Remover exercício</button>
                                </fieldset>
                            ))}

                            <div className="grupo-botoes">
                                <button className="botao-secundario" type="button" onClick={() => alterarDia(dia.id, { exercicios: [...dia.exercicios, novoExercicio()] })}>Adicionar exercício</button>
                                <button className="botao-perigo" type="button" onClick={() => setDias(dias.filter((item) => item.id !== dia.id))}>Remover dia</button>
                            </div>
                        </fieldset>
                    ))}

                    <div className="grupo-botoes">
                        <button className="botao-secundario" type="button" onClick={() => setDias([...dias, novoDia()])}>Adicionar dia de treino</button>
                        <button type="submit">{enviando ? "Salvando…" : "Salvar ficha"}</button>
                    </div>
                </fieldset>
            </form>
            {mensagem && <p className="mensagem" role="status">{mensagem}</p>}
        </section>
    );
}

export default CriarFichas;
