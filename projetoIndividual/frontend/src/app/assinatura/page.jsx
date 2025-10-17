"use client";

import "./assinatura.css";


export default function AssinaturaPage() {
  const planos = [
    {
      nome: "Starter",
      publico: "Pequenos escritórios",
      preco: "R$ 199/mês",
      descricao: [
        "Materiais básicos de escritório",
        "Entrega mensal automática",
        "Atendimento por e-mail",
        "Suporte comercial em horário comercial",
      ],
    },
    {
      nome: "Business",
      publico: "Médias empresas",
      preco: "R$ 499/mês",
      descricao: [
        "Materiais personalizados com logo da empresa",
        "Entrega quinzenal",
        "Prioridade no atendimento",
        "Gestor de conta dedicado",
      ],
    },
    {
      nome: "Premium",
      publico: "Grandes empresas",
      preco: "Sob consulta",
      descricao: [
        "Soluções sob medida para sua empresa",
        "Entrega sob demanda",
        "Suporte 24h / 7 dias por semana",
        "Consultoria exclusiva para redução de custos",
      ],
    },
  ];

  return (
    <div className="assinatura-container container py-5">
      <h1 className="text-center mb-5">Planos Empresariais</h1>

      {planos.map((plano, index) => (
        <div
          className={`plano-card row align-items-center mb-5 ${
            index % 2 === 0 ? "flex-row" : "flex-row-reverse"
          }`}
          key={plano.nome}
        >
          {/* Lado esquerdo — texto */}
          <div className="col-md-6">
            <h2 className="plano-nome">{plano.nome}</h2>
            <p className="plano-publico">{plano.publico}</p>
            <ul className="plano-descricao">
              {plano.descricao.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p className="plano-preco">{plano.preco}</p>
            <a href="/cotacao" className="btn btn-primary mt-3">
              Assinar
            </a>
          </div>

          {/* Lado direito — imagem ilustrativa */}
          <div className="col-md-6 text-center">
            <img
              src={'starter.png'}
              alt={plano.nome}
              className="img-fluid plano-img"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
