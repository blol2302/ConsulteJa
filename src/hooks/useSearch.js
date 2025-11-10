import { useEffect, useState } from 'react';
import { fetchProduct } from '../services/api';

export default function useSearch() {
  const [barcode, setBarcode] = useState('');
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem('cj_history');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cj_history', JSON.stringify(history.slice(0, 10)));
    } catch {
      /* ignore */
    }
  }, [history]);

  async function search() {
    setError('');
    setProduct(null);
    const code = barcode.replace(/\D/g, '');
    if (!code) {
      setError('Informe um código de barras válido.');
      return;
    }
    setLoading(true);
    try {
      const result = await fetchProduct(code);
      if (result) {
        setProduct(result);
        setHistory((prev) =>
          [
            { barcode: code, name: result.name, price: result.price, ts: Date.now() },
            ...prev.filter((h) => h.barcode !== code),
          ].slice(0, 10)
        );
      } else {
        setError('Produto não encontrado.');
      }
    } catch (e) {
      setError(e.message || 'Erro ao consultar.');
    } finally {
      setLoading(false);
    }
  }

  function clearHistory() {
    setHistory([]);
  }

  return { barcode, setBarcode, product, loading, error, history, search, clearHistory };
}
