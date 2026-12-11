function ConteudoFicha({ ficha }) {
    return (
        <>
            <p className="nome-ficha">{ficha.nome}</p>
            {ficha.dias.length === 0 && <p className="mensagem">A ficha ainda não tem dias de treino.</p>}
            {ficha.dias.map((dia) => (
                <div className="treino-dia" key={dia.id}>
                    <h3><span className="estado estado-inativo">Dia {dia.dia}</span>{dia.nome}</h3>
                    {dia.exercicios.length === 0 && <p>Sem exercícios cadastrados.</p>}
                    <ul className="lista-exercicios">
                        {dia.exercicios.map((exercicio) => (
                            <li key={exercicio.id}>
                                <strong>{exercicio.nome}</strong><span>{exercicio.series} séries × {exercicio.repeticoes} rep.</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}

export default ConteudoFicha;
