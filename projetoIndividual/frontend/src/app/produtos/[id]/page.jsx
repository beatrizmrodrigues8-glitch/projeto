"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import "../produtos.css";

export default function ProdutoDetalhes() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3001/produtos/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduto(data);
        setCarregando(false);
      })
      .catch(() => setCarregando(false));
  }, [id]);

  if (carregando) return <div className="text-center mt-5">Carregando produto...</div>;
  if (!produto || produto.erro) return <div className="text-center mt-5">Produto não encontrado.</div>;

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-lg">
        <h2 className="text-center mb-4">{produto.descricao}</h2>
        <p><strong>Categoria:</strong> {produto.categoria}</p>
        <p><strong>Preço:</strong> R$ {produto.preco.toFixed(2)}</p>
        <p><strong>Status:</strong> {produto.status}</p>
      </div>
    </div>
  );
}
