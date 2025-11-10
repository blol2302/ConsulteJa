export default function HistoryList({ items = [], onSelect, onClear }) {
  if (!items.length) return null;
  return (
    <div className="card mt-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="m-0">Histórico</h6>
          <button className="btn btn-sm btn-outline-secondary" onClick={onClear}>
            Limpar
          </button>
        </div>
        <ul className="list-group list-group-flush">
          {items.map((h) => (
            <li key={h.barcode} className="list-group-item d-flex justify-content-between align-items-center">
              <div className="me-3">
                <span className="fw-medium">{h.name}</span>
                <div className="small text-muted">EAN: {h.barcode}</div>
              </div>
              <div className="text-nowrap">
                <span className="badge bg-secondary">R$ {Number(h.price).toFixed(2)}</span>
                <button className="btn btn-sm btn-link ms-2" onClick={() => onSelect(h.barcode)}>
                  Reconsultar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
