function ConteudoFicha({ ficha }) {
    return (
        <>
            <p>{ficha.nome}</p>
            {ficha.dias.length === 0 && <p>A ficha ainda não tem dias de treino.</p>}
            {ficha.dias.map((dia) => (
                <div key={dia.id}>
                    <p><strong>Dia {dia.dia} · {dia.nome}</strong></p>
                    {dia.exercicios.length === 0 && <p>Sem exercícios cadastrados.</p>}
                    <ul>
                        {dia.exercicios.map((exercicio) => (
                            <li key={exercicio.id}>
                                {exercicio.nome} · {exercicio.series} séries de {exercicio.repeticoes} repetições
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}

export default ConteudoFicha;
