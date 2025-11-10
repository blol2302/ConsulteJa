import { useEffect, useState } from "react";
import useSearch from "./hooks/useSearch";
import useProducts from "./hooks/useProducts";

import SearchBar from "./components/SearchBar";
import ProductCard from "./components/ProductCard";
import HistoryList from "./components/HistoryList";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function App() {
  // Consulta (busca por código)
  const {
    barcode,
    setBarcode,
    product,
    loading,
    error,
    history,
    search,
    clearHistory,
  } = useSearch();

  // Produtos (gerenciamento)
  const {
    products,
    loading: loadingProducts,
    error: errorProducts,
    create,
    remove,
  } = useProducts();

  // Abas
  const [tab, setTab] = useState("consulta"); // 'consulta' | 'produtos'

  function requery(code) {
    setBarcode(code);
    setTimeout(search, 0);
  }

  useEffect(() => {
    // Pronto para integrar leitor físico de código de barras, se necessário
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#/">
            <img src="/assets/logo.svg" alt="Logo" width="28" height="28" />
            <strong>ConsulteJá</strong>
          </a>
        </div>
      </nav>

      {/* CONTEÚDO */}
      <main className="container my-4">
        {/* Abas */}
        <ul className="nav nav-pills mb-3">
          <li className="nav-item">
            <button
              className={`nav-link ${tab === "consulta" ? "active" : ""}`}
              onClick={() => setTab("consulta")}
            >
              Consulta
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${tab === "produtos" ? "active" : ""}`}
              onClick={() => setTab("produtos")}
            >
              Produtos
            </button>
          </li>
        </ul>

        {/* Aba: Consulta */}
        {tab === "consulta" && (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="mb-3">
                <div className="mb-2">
                  <span className="badge badge-muted rounded-pill">
                    Pesquise seu produto aqui
                  </span>
                </div>
                <SearchBar
                  barcode={barcode}
                  setBarcode={setBarcode}
                  onSearch={search}
                  loading={loading}
                />
              </div>

              {error && <div className="alert alert-warning">{error}</div>}
              <ProductCard product={product} />
              <HistoryList
                items={history}
                onSelect={requery}
                onClear={clearHistory}
              />
            </div>
          </div>
        )}

        {/* Aba: Produtos (lista + formulário) */}
        {tab === "produtos" && (
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title mb-3">Adicionar Produto</h5>
                  {errorProducts && (
                    <div className="alert alert-warning">{errorProducts}</div>
                  )}
                  <ProductForm onCreate={create} loading={loadingProducts} />
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title mb-3">Produtos Cadastrados</h5>
                  <ProductList items={products} onRemove={remove} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-dark text-light py-3 mt-5 border-top border-secondary">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <span className="badge bg-secondary text-dark fw-bold">B</span>
            <small>© 2025 Produzido por Brenno Lillon</small>
          </div>

          <div className="d-flex gap-3">
            <a
              href="https://www.instagram.com/seu_instagram_aqui"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light fs-5"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/55SEUNUMERO?text=Olá!%20Quero%20saber%20mais%20sobre%20o%20ConsulteJá"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light fs-5"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.facebook.com/seu_facebook_aqui"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light fs-5"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
