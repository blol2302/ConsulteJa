// src/services/api.js

const LS_KEY = 'cj_products'; // chave do localStorage

// Funções auxiliares de leitura/escrita local
function readLocalProducts() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalProducts(items) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
  } catch {}
}

// --------------------- //
//  API PRINCIPAL
// --------------------- //

// Carrega os produtos da base JSON (em /public/products.json)
export async function loadBaseProducts() {
  const res = await fetch('/products.json', { cache: 'no-store' });
  return res.json();
}

// Combina base + produtos locais (sem duplicar)
export async function getAllProducts() {
  const base = await loadBaseProducts();
  const extra = readLocalProducts();
  const map = new Map();

  for (const p of base) map.set(String(p.barcode), p);
  for (const p of extra) map.set(String(p.barcode), p);

  return Array.from(map.values());
}

// Busca produto por código de barras (em todos)
export async function fetchProduct(barcode) {
  const all = await getAllProducts();
  const b = String(barcode || '').trim();
  return all.find((p) => String(p.barcode) === b) || null;
}

// Adiciona novo produto (localStorage)
export async function addProduct(product) {
  const { barcode, name, description, price, image } = product;

  const code = String(barcode || '').replace(/\D/g, '');
  if (!code) throw new Error('Informe um código de barras válido.');
  if (!name?.trim()) throw new Error('Informe o nome do produto.');
  if (price === '' || isNaN(Number(price))) throw new Error('Preço inválido.');

  // Evita duplicar se já existir
  const all = await getAllProducts();
  if (all.some((p) => String(p.barcode) === code)) {
    throw new Error('Já existe um produto com esse código de barras.');
  }

  const extra = readLocalProducts();
  extra.unshift({
    barcode: code,
    name: name.trim(),
    description: description?.trim() || '',
    price: Number(price),
    image: image?.trim() || 'https://via.placeholder.com/640x360?text=Produto',
  });

  writeLocalProducts(extra);
  return true;
}

// Remove produto do localStorage
export function removeProduct(barcode) {
  const code = String(barcode || '').trim();
  const extra = readLocalProducts();
  const next = extra.filter((p) => String(p.barcode) !== code);
  writeLocalProducts(next);
  return next.length !== extra.length;
}
