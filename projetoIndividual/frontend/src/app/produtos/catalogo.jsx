"use client";

import { useEffect, useState } from "react";
import ProdutoCard from "@/components/ProdutoCard"; // ajuste o caminho se necessário
import "./produtos.css";

export default function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/produtos")
      .then(res => res.json())
      .then(data => {
        setProdutos(data);
        setCarregando(false);
      })
      .catch(() => setCarregando(false));
  }, []);

  if (carregando) return <div className="text-center mt-5">Carregando catálogo...</div>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Catálogo de Produtos</h2>
      <div className="row">
        {produtos.map(produto => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>
    </div>
  );
}
