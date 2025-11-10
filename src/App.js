import { useEffect } from 'react';
import useSearch from './hooks/useSearch';
import SearchBar from './components/SearchBar';
import ProductCard from './components/ProductCard';
import HistoryList from './components/HistoryList';

export default function App() {
  const { barcode, setBarcode, product, loading, error, history, search, clearHistory } = useSearch();

  function requery(code) {
    setBarcode(code);
    setTimeout(search, 0);
  }

  useEffect(() => {
    // pronto para integrar leitor físico se necessário
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#/">
            <img src="/assets/logo.svg" alt="Logo" width="28" height="28" />
            <strong>ConsulteJá</strong>
          </a>
        </div>
      </nav>

      <main className="container my-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="mb-3">
              <div className="mb-2">
                <span className="badge badge-muted rounded-pill">Pesquise seu produto aqui</span>
              </div>
              <SearchBar barcode={barcode} setBarcode={setBarcode} onSearch={search} loading={loading} />
            </div>

            {error && <div className="alert alert-warning">{error}</div>}
            <ProductCard product={product} />
            <HistoryList items={history} onSelect={requery} onClear={clearHistory} />

            <footer className="text-center mt-4">
              <small>Feito por Brenno Lillon.</small>
            </footer>
          </div>
        </div>
      </main>
    </>
  );
}
