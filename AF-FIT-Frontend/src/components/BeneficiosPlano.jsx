function BeneficiosPlano({ beneficios, id }) {
    return (
        <ul className="beneficios-plano" id={id} aria-label="Benefícios do plano">
            {beneficios.map((beneficio) => <li key={beneficio}>{beneficio}</li>)}
        </ul>
    );
}

export default BeneficiosPlano;
