export default function ProductList({ items = [], onRemove }) {
  if (!items.length) return <div className="text-muted">Nenhum produto cadastrado ainda.</div>;

  return (
    <div className="table-responsive">
      <table className="table table-sm align-middle">
        <thead>
          <tr>
            <th>EAN</th>
            <th>Nome</th>
            <th className="d-none d-md-table-cell">Descrição</th>
            <th>Preço</th>
            <th className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map(p => (
            <tr key={p.barcode}>
              <td><code>{p.barcode}</code></td>
              <td>{p.name}</td>
              <td className="d-none d-md-table-cell">{p.description}</td>
              <td>R$ {Number(p.price).toFixed(2)}</td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-danger"
                        onClick={() => onRemove(p.barcode)}>
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
