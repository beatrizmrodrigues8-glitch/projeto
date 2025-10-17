"use client";

import Link from "next/link";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./navbar.css"; // arquivo de estilo que criaremos abaixo

export default function Navbar() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
      <div className="container">
        {/* Logo */}
        <Link href="/" className="navbar-brand fw-bold text-primary">
          Office<span className="text-dark">Pro</span>Supply
        </Link>

        {/* Botão mobile */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded={isExpanded}
          aria-label="Toggle navigation"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <i className="bi bi-list fs-2 text-primary"></i>
        </button>

        {/* Itens do menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <Link href="/" className="nav-link fw-semibold">
                Home
              </Link>
            </li>

            {/* Dropdown Catálogo */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fw-semibold"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Catálogo
              </a>
              <ul className="dropdown-menu shadow-sm animate-dropdown">
                <li>
                  <Link href="/catalogo/papelaria" className="dropdown-item">
                    Papelaria e Escritório
                  </Link>
                </li>
                <li>
                  <Link href="/catalogo/informatica" className="dropdown-item">
                    Informática e Periféricos
                  </Link>
                </li>
                <li>
                  <Link href="/catalogo/higiene" className="dropdown-item">
                    Higiene e Café
                  </Link>
                </li>
                <li>
                  <Link href="/catalogo/moveis" className="dropdown-item">
                    Móveis Corporativos
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link href="/cotacao" className="nav-link fw-semibold">
                Cotação
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/assinatura" className="nav-link fw-semibold">
                Planos
              </Link>
            </li>

            {/* Campo de pesquisa */}
            <li className="nav-item ms-lg-3">
              <form className="d-flex align-items-center search-form" role="search">
                <input
                  className="form-control search-input"
                  type="search"
                  placeholder="Buscar produtos..."
                  aria-label="Search"
                />
                <button className="btn btn-primary search-btn" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </form>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
