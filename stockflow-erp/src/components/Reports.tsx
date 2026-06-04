import React from 'react';
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Info,
} from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency, calcInventoryValue, getStockStatus, getLowStockProducts } from '../utils/helpers';
import styles from './Reports.module.css';

interface ReportsProps {
  products: Product[];
}

const Reports: React.FC<ReportsProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Reportes de inventario</h1>
        </div>
        <p className={styles.emptyNote}>No hay productos registrados para generar reportes.</p>
      </div>
    );
  }

  const lowStock = getLowStockProducts(products);
  const totalValue = calcInventoryValue(products);

  const maxProduct = products.reduce((a, b) => (a.stockActual > b.stockActual ? a : b));
  const minProduct = products.reduce((a, b) => (a.stockActual < b.stockActual ? a : b));

  const categoryValues = products.reduce<Record<string, number>>((acc, p) => {
    const val = p.stockActual * p.costoUnitario;
    acc[p.categoria] = (acc[p.categoria] || 0) + val;
    return acc;
  }, {});

  const categorySorted = Object.entries(categoryValues).sort((a, b) => b[1] - a[1]);
  const maxCatValue = categorySorted[0]?.[1] ?? 1;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Reportes de inventario</h1>
          <p className={styles.subtitle}>Resumen automático — AR EATS Comedores Industriales</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className={styles.summaryGrid}>
        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon} style={{ background: 'rgba(16,185,129,0.1)', color: '#059669' }}>
            <DollarSign size={22} />
          </div>
          <div>
            <p className={styles.summaryLabel}>Valor total del inventario</p>
            <p className={styles.summaryValue} style={{ color: '#059669' }}>
              {formatCurrency(totalValue)}
            </p>
          </div>
        </div>

        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon} style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}>
            <TrendingUp size={22} />
          </div>
          <div>
            <p className={styles.summaryLabel}>Mayor stock actual</p>
            <p className={styles.summaryValue} style={{ color: '#1d4ed8' }}>
              {maxProduct.nombre}
            </p>
            <p className={styles.summaryMeta}>
              {maxProduct.stockActual} {maxProduct.unidad} · {maxProduct.categoria}
            </p>
          </div>
        </div>

        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon} style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>
            <TrendingDown size={22} />
          </div>
          <div>
            <p className={styles.summaryLabel}>Menor stock actual</p>
            <p className={styles.summaryValue} style={{ color: '#dc2626' }}>
              {minProduct.nombre}
            </p>
            <p className={styles.summaryMeta}>
              {minProduct.stockActual} {minProduct.unidad} · {minProduct.categoria}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        {/* Low stock list */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <AlertTriangle size={16} color="#f59e0b" />
            <h2 className={styles.cardTitle}>
              Productos con stock bajo o sin stock
              <span className={styles.alertCount}>{lowStock.length}</span>
            </h2>
          </div>
          {lowStock.length === 0 ? (
            <p className={styles.allOkNote}>✓ Todos los productos tienen stock suficiente.</p>
          ) : (
            <div className={styles.lowStockList}>
              {lowStock.map((p) => {
                const status = getStockStatus(p);
                const deficit = p.stockMinimo - p.stockActual;
                return (
                  <div key={p.id} className={styles.lowRow}>
                    <div className={styles.lowInfo}>
                      <p className={styles.lowName}>{p.nombre}</p>
                      <p className={styles.lowMeta}>
                        {p.categoria} · Stock: {p.stockActual}/{p.stockMinimo} {p.unidad}
                        {deficit > 0 && ` · Falta: ${deficit} ${p.unidad}`}
                      </p>
                    </div>
                    <div className={styles.lowRight}>
                      <span className={status === 'out' ? styles.tagOut : styles.tagLow}>
                        {status === 'out' ? 'Sin stock' : 'Stock bajo'}
                      </span>
                      <p className={styles.lowCost}>
                        Reponer ≈ {formatCurrency(deficit > 0 ? deficit * p.costoUnitario : 0)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Value by category */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <DollarSign size={16} color="#3b82f6" />
            <h2 className={styles.cardTitle}>Valor por categoría</h2>
          </div>
          <div className={styles.categoryList}>
            {categorySorted.map(([cat, val]) => (
              <div key={cat} className={styles.catRow}>
                <div className={styles.catLabelRow}>
                  <span className={styles.catName}>{cat}</span>
                  <span className={styles.catValue}>{formatCurrency(val)}</span>
                </div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${(val / maxCatValue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendation */}
      {lowStock.length > 0 && (
        <div className={styles.recommendation}>
          <Info size={18} color="#0369a1" />
          <div>
            <p className={styles.recTitle}>Recomendación automática</p>
            <p className={styles.recDesc}>
              Se detectaron <strong>{lowStock.length} producto(s)</strong> con stock bajo o sin stock.{' '}
              <strong>Revisar reposición de productos con stock bajo</strong> para evitar quiebres operativos en AR EATS.
              El costo estimado de reposición total es{' '}
              <strong>
                {formatCurrency(
                  lowStock.reduce((acc, p) => {
                    const d = p.stockMinimo - p.stockActual;
                    return acc + (d > 0 ? d * p.costoUnitario : 0);
                  }, 0)
                )}
              </strong>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
