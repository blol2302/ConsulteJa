export async function fetchProduct(barcode) {
  try {
    const res = await fetch('/products.json', { cache: 'no-store' }); // lê do /public
    const list = await res.json();
    const b = String(barcode || '').trim();
    return list.find((p) => String(p.barcode) === b) || null;
  } catch (err) {
    console.error('Erro ao buscar dados:', err);
    throw new Error('Falha ao acessar a API local');
  }
}
