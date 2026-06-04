import type { Product, StockStatus } from '../types';

export function getStockStatus(product: Product): StockStatus {
  if (product.stockActual === 0) return 'out';
  if (product.stockActual < product.stockMinimo) return 'low';
  return 'sufficient';
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(value);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getTodayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export function calcInventoryValue(products: Product[]): number {
  return products.reduce((acc, p) => acc + p.stockActual * p.costoUnitario, 0);
}

export function getLowStockProducts(products: Product[]): Product[] {
  return products.filter((p) => getStockStatus(p) !== 'sufficient');
}
