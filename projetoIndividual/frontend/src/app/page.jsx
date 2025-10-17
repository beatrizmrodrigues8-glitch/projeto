"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/blocks/Navbar";
import Footer from "@/components/blocks/Footer";
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export default function HomePage() {
  // Texto com efeito de digitação
  const fullText = "Tudo o que o seu escritório precisa — em um só lugar.";
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section com vídeo de fundo */}
      <section className="hero-section position-relative text-center text-white">
        <video
          className="hero-video"
          src="/escritoriovideo2.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="overlay"></div>

        <div className="container position-relative z-1 py-5">
          <h1 className={`display-5 fw-bold hero-text ${show ? "fade-in" : ""}`}>
            {text}
            <span className="cursor">|</span>
          </h1>

          <p className="lead fade-in-delay">
            Materiais, tecnologia e entrega rápida para empresas.
          </p>

          <div className="d-flex justify-content-center gap-3 mt-3 fade-in-delay-2">
            <a href="/produtos" className="btn btn-primary">Ver Catálogo</a>
            <a href="/cotacao" className="btn btn-outline-light">Solicitar Cotação</a>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="container py-5">
        <h2 className="text-center mb-5 fw-bold display-6">Categorias de Produtos</h2>

        <div className="row g-4 justify-content-center">
          {/* Card 1 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="categoria-card text-center p-4 rounded-4 shadow-sm bg-white h-100">
              <img src="/basico.jpg" className="img-fluid rounded-3 mb-3" alt="Papelaria e Escritório" />
              <h5 className="fw-bold">Papelaria e Escritório</h5>
              <p className="text-muted">Papel A4, canetas, pastas, blocos, etiquetas</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="categoria-card text-center p-4 rounded-4 shadow-sm bg-white h-100">
              <img src="/eletro.jpg" className="img-fluid rounded-3 mb-3" alt="Informática e Periféricos" />
              <h5 className="fw-bold">Informática e Periféricos</h5>
              <p className="text-muted">Notebooks, impressoras, teclados, mouses</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="categoria-card text-center p-4 rounded-4 shadow-sm bg-white h-100">
              <img src="/copos.jpg" className="img-fluid rounded-3 mb-3" alt="Higiene e Café" />
              <h5 className="fw-bold">Higiene e Café</h5>
              <p className="text-muted">Copos, papel toalha, café, descartáveis</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="categoria-card text-center p-4 rounded-4 shadow-sm bg-white h-100">
              <img src="/moveis.jpg" className="img-fluid rounded-3 mb-3" alt="Móveis Corporativos" />
              <h5 className="fw-bold">Móveis Corporativos</h5>
              <p className="text-muted">Cadeiras, mesas, suportes, organizadores</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="mb-5 fw-bold">Vantagens para Empresas</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-6 col-md-3">
              <i className="bi bi-truck fs-1 text-primary mb-3 icon-hover"></i>
              <p className="fw-semibold">Entrega mensal automática</p>
            </div>
            <div className="col-6 col-md-3">
              <i className="bi bi-percent fs-1 text-success mb-3 icon-hover"></i>
              <p className="fw-semibold">Descontos progressivos para CNPJ</p>
            </div>
            <div className="col-6 col-md-3">
              <i className="bi bi-envelope-paper fs-1 text-warning mb-3 icon-hover"></i>
              <p className="fw-semibold">Pedidos personalizados por e-mail</p>
            </div>
            <div className="col-6 col-md-3">
              <i className="bi bi-shield-lock fs-1 text-danger mb-3 icon-hover"></i>
              <p className="fw-semibold">Portal seguro para empresas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Planos */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2 className="text-center fw-bold mb-5 text-primary">Planos Empresariais</h2>

          <div className="row g-3 justify-content-center">
            {/* Starter */}
            <div className="col-12 col-sm-6 col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 bg-light-subtle text-center p-3">
                <h4 className="fw-bold text-warning">Starter</h4>
                <p className="text-muted">Pequenos escritórios</p>
                <ul className="list-unstyled text-muted text-start">
                  <li>✔ Materiais básicos de escritório</li>
                  <li>✔ Entrega mensal automática</li>
                  <li>✔ Atendimento por e-mail</li>
                </ul>
                <h5 className="fw-bold mt-3 mb-4">R$ 199/mês</h5>
                <a href="/assinatura" className="btn btn-warning text-white px-4 fw-semibold">Ver detalhes</a>
              </div>
            </div>

            {/* Business */}
            <div className="col-12 col-sm-6 col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 bg-light-subtle text-center p-3">
                <h4 className="fw-bold text-warning">Business</h4>
                <p className="text-muted">Médias empresas</p>
                <ul className="list-unstyled text-muted text-start">
                  <li>✔ Materiais personalizados</li>
                  <li>✔ Entrega quinzenal</li>
                  <li>✔ Prioridade no atendimento</li>
                </ul>
                <h5 className="fw-bold mt-3 mb-4">R$ 499/mês</h5>
                <a href="/assinatura" className="btn btn-warning text-white px-4 fw-semibold">Ver detalhes</a>
              </div>
            </div>

            {/* Premium */}
            <div className="col-12 col-sm-6 col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 bg-light-subtle text-center p-3">
                <h4 className="fw-bold text-warning">Premium</h4>
                <p className="text-muted">Grandes empresas</p>
                <ul className="list-unstyled text-muted text-start">
                  <li>✔ Consultoria e suporte exclusivos</li>
                  <li>✔ Entrega sob demanda</li>
                  <li>✔ Soluções personalizadas</li>
                </ul>
                <h5 className="fw-bold mt-3 mb-4">Sob consulta</h5>
                <a href="/assinatura" className="btn btn-warning text-white px-4 fw-semibold">Ver detalhes</a>
              </div>
            </div>
          </div>
        </div>
      </section>

  
    </>
  );
}
// .imagemParada{
//   background-attachment: fixed;
//    background-image:url('/imagens/teste.webp ' );
//    height: 500px; /* Ou qualquer altura que você precise */
//      width: 100%;
//      background-repeat: no-repeat;
//      background-size: cover; /* Para garantir que cubra a área */
//      background-position: center center;
//  }
 
 
 
 
 
//  <div className="imagemParada">
//    <h1>OIIIIIIIIIIIII</h1>
//  </div>