export default function SearchBar({ barcode, setBarcode, onSearch, loading }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') onSearch();
  }

  return (
    <div className="input-group input-lg">
      <span className="input-group-text">EAN</span>
      <input
        className="form-control"
        placeholder="Digite ou leia o código de barras e pressione Enter"
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
        onKeyDown={handleKeyDown}
        inputMode="numeric"
        autoFocus
      />
      <button className="btn btn-primary" disabled={loading} onClick={onSearch}>
        {loading ? (
          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
        ) : (
          'Consultar'
        )}
      </button>
    </div>
  );
}
