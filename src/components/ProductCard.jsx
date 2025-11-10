export default function ProductCard({ product }) {
  if (!product) return null;
  return (
    <div className="card shadow-sm mt-3">
      <div className="row g-0 align-items-stretch">
        <div className="col-md-5">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded-start h-100 w-100 object-fit-cover"
          />
        </div>
        <div className="col-md-7">
          <div className="card-body">
            <h5 className="card-title mb-1">{product.name}</h5>
            <p className="text-muted small mb-2">Código: {product.barcode}</p>
            <p className="card-text">{product.description}</p>
            <span className="badge rounded-pill bg-primary fs-6">
              R$ {Number(product.price).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
