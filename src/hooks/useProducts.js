import { useEffect, useState } from 'react';
import { getAllProducts, addProduct, removeProduct } from '../services/api';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      const all = await getAllProducts();
      setProducts(all);
    } catch (e) {
      setError(e.message || 'Erro ao carregar produtos.');
    } finally {
      setLoading(false);
    }
  }

  async function create(product) {
    setError('');
    try {
      await addProduct(product);
      await refresh();
      return true;
    } catch (e) {
      setError(e.message || 'Erro ao adicionar produto.');
      return false;
    }
  }

  async function remove(code) {
    try {
      const ok = removeProduct(code);
      if (ok) await refresh();
    } catch (e) {
      setError(e.message || 'Erro ao remover produto.');
    }
  }

  useEffect(() => { refresh(); }, []);

  return { products, loading, error, refresh, create, remove };
}
