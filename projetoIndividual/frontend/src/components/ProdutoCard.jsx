import Link from "next/link";
import "./ProdutoCard.css"; // você pode criar esse arquivo ou usar o global

export default function ProdutoCard({ produto }) {
  return (
    <div className="col-md-4 mb-4">
      <Link href={`/produtos/${produto.id}`} className="text-decoration-none">
        <div className="produto-card card h-100 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">{produto.descricao}</h5>
            <p className="card-text">Categoria: {produto.categoria}</p>
            <img
  src={produto.imagem}
  alt={produto.descricao}
  className="card-img-top"
  style={{ height: "200px", objectFit: "cover" }}
/>
            <span className={`badge ${produto.status === "disponível" ? "bg-success" : "bg-secondary"}`}>
              {produto.status}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
