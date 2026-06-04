import React from 'react';
import {
  Package,
  AlertTriangle,
  DollarSign,
  Activity,
  TrendingDown,
  TrendingUp,
  Clock,
} from 'lucide-react';
import type { Product, Movement } from '../types';
import {
  formatCurrency,
  calcInventoryValue,
  getLowStockProducts,
  getStockStatus,
  formatDate,
} from '../utils/helpers';
import styles from './Dashboard.module.css';

interface DashboardProps {
  products: Product[];
  movements: Movement[];
  onNavigate: (view: 'inventario' | 'movimientos' | 'reportes') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ products, movements, onNavigate }) => {
  const lowStock = getLowStockProducts(products);
  const totalValue = calcInventoryValue(products);
  const recentMovements = [...movements].reverse().slice(0, 5);

  const stats = [
    {
      label: 'Total de productos',
      value: products.length,
      icon: <Package size={22} />,
      color: '#3b82f6',
      bg: 'rgba(59,130,246,0.08)',
      suffix: 'registrados',
    },
    {
      label: 'Stock bajo / Sin stock',
      value: lowStock.length,
      icon: <AlertTriangle size={22} />,
      color: '#f59e0b',
      bg: 'rgba(245,158,11,0.08)',
      suffix: 'requieren atención',
    },
    {
      label: 'Valor del inventario',
      value: formatCurrency(totalValue),
      icon: <DollarSign size={22} />,
      color: '#10b981',
      bg: 'rgba(16,185,129,0.08)',
      suffix: 'estimado total',
    },
    {
      label: 'Movimientos totales',
      value: movements.length,
      icon: <Activity size={22} />,
      color: '#8b5cf6',
      bg: 'rgba(139,92,246,0.08)',
      suffix: 'registrados',
    },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard de Inventario</h1>
          <p className={styles.subtitle}>
            Caso piloto: <strong>AR EATS Comedores Industriales</strong>
          </p>
        </div>
        <div className={styles.headerBadges}>
          <span className={styles.mvpBadge}>Prototipo funcional — Módulo Inventario</span>
          <span className={styles.pilotBadge}>Caso piloto: AR EATS Comedores Industriales</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        {stats.map((s, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>{s.label}</p>
              <p className={styles.statValue} style={{ color: s.color }}>
                {s.value}
              </p>
              <p className={styles.statSuffix}>{s.suffix}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.bottomGrid}>
        {/* Low Stock Alert */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitleRow}>
              <AlertTriangle size={16} color="#f59e0b" />
              <h2 className={styles.cardTitle}>Alertas de stock</h2>
            </div>
            <button className={styles.linkBtn} onClick={() => onNavigate('inventario')}>
              Ver inventario →
            </button>
          </div>
          {lowStock.length === 0 ? (
            <p className={styles.emptyNote}>✓ Todos los productos tienen stock suficiente.</p>
          ) : (
            <div className={styles.alertList}>
              {lowStock.map((p) => {
                const status = getStockStatus(p);
                return (
                  <div key={p.id} className={styles.alertRow}>
                    <div>
                      <p className={styles.alertName}>{p.nombre}</p>
                      <p className={styles.alertMeta}>
                        {p.categoria} · Stock: {p.stockActual} {p.unidad} (mín. {p.stockMinimo})
                      </p>
                    </div>
                    <span
                      className={
                        status === 'out' ? styles.tagOut : styles.tagLow
                      }
                    >
                      {status === 'out' ? 'Sin stock' : 'Stock bajo'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Movements */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitleRow}>
              <Clock size={16} color="#8b5cf6" />
              <h2 className={styles.cardTitle}>Últimos movimientos</h2>
            </div>
            <button className={styles.linkBtn} onClick={() => onNavigate('movimientos')}>
              Ver todos →
            </button>
          </div>
          {recentMovements.length === 0 ? (
            <p className={styles.emptyNote}>No hay movimientos registrados aún.</p>
          ) : (
            <div className={styles.movementList}>
              {recentMovements.map((m) => (
                <div key={m.id} className={styles.movementRow}>
                  <div className={styles.movementIcon}>
                    {m.tipo === 'Entrada' ? (
                      <TrendingUp size={15} color="#10b981" />
                    ) : (
                      <TrendingDown size={15} color="#ef4444" />
                    )}
                  </div>
                  <div className={styles.movementInfo}>
                    <p className={styles.movementName}>{m.productName}</p>
                    <p className={styles.movementMeta}>{m.motivo}</p>
                  </div>
                  <div className={styles.movementRight}>
                    <span
                      className={m.tipo === 'Entrada' ? styles.movIn : styles.movOut}
                    >
                      {m.tipo === 'Entrada' ? '+' : '-'}{m.cantidad} {m.tipo === 'Entrada' ? '↑' : '↓'}
                    </span>
                    <span className={styles.movDate}>{formatDate(m.fecha.split('T')[0])}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status Banner */}
      <div className={styles.statusBanner}>
        <div className={styles.statusDot} />
        <div>
          <p className={styles.statusTitle}>Estado del sistema: MVP en desarrollo</p>
          <p className={styles.statusDesc}>
            Este prototipo representa la fase inicial del módulo de inventario de StockFlow ERP. 
            Los datos se almacenan localmente en el navegador.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
