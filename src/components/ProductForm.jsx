import { useState } from 'react';

export default function ProductForm({ onCreate, loading }) {
  const [form, setForm] = useState({
    barcode: '', name: '', description: '', price: '', image: ''
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await onCreate(form);
    if (ok) {
      setForm({ barcode: '', name: '', description: '', price: '', image: '' });
    }
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit}>
      <div className="col-sm-4">
        <label className="form-label">Código de Barras (EAN)</label>
        <input name="barcode" className="form-control" value={form.barcode}
               onChange={handleChange} inputMode="numeric" required />
      </div>
      <div className="col-sm-8">
        <label className="form-label">Nome</label>
        <input name="name" className="form-control" value={form.name}
               onChange={handleChange} required />
      </div>
      <div className="col-12">
        <label className="form-label">Descrição</label>
        <input name="description" className="form-control" value={form.description}
               onChange={handleChange} />
      </div>
      <div className="col-sm-4">
        <label className="form-label">Preço</label>
        <input name="price" className="form-control" value={form.price}
               onChange={handleChange} inputMode="decimal" placeholder="0.00" required />
      </div>
      <div className="col-sm-8">
        <label className="form-label">URL da Imagem (opcional)</label>
        <input name="image" className="form-control" value={form.image}
               onChange={handleChange} placeholder="https://..." />
      </div>
      <div className="col-12 d-flex justify-content-end">
        <button className="btn btn-primary" disabled={loading}>
          {loading ? 'Salvando...' : 'Adicionar Produto'}
        </button>
      </div>
    </form>
  );
}
