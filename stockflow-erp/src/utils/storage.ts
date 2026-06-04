import type { Product, Movement } from '../types';

const PRODUCTS_KEY = 'stockflow_products';
const MOVEMENTS_KEY = 'stockflow_movements';

export function getProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function getMovements(): Movement[] {
  try {
    const raw = localStorage.getItem(MOVEMENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMovements(movements: Movement[]): void {
  localStorage.setItem(MOVEMENTS_KEY, JSON.stringify(movements));
}

export function clearAll(): void {
  localStorage.removeItem(PRODUCTS_KEY);
  localStorage.removeItem(MOVEMENTS_KEY);
}
