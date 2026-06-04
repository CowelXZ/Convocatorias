import React from 'react';
import { Settings, Database, Trash2, RefreshCw } from 'lucide-react';
import styles from './Configuration.module.css';

interface ConfigurationProps {
  onReset: () => void;
  productCount: number;
  movementCount: number;
}

const Configuration: React.FC<ConfigurationProps> = ({ onReset, productCount, movementCount }) => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Configuración del sistema</h1>
        <p className={styles.subtitle}>Ajustes del prototipo StockFlow ERP</p>
      </div>

      <div className={styles.cardsGrid}>
        {/* System info */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Settings size={16} color="#3b82f6" />
            <h2 className={styles.cardTitle}>Información del sistema</h2>
          </div>
          <div className={styles.infoList}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Nombre del sistema</span>
              <span className={styles.infoValue}>StockFlow ERP</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Versión</span>
              <span className={styles.infoBadge}>v0.1.0 — MVP</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Módulo activo</span>
              <span className={styles.infoValue}>Inventario</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Caso piloto</span>
              <span className={styles.infoValue}>AR EATS Comedores Industriales</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Estado</span>
              <span className={styles.statusBadge}>🟡 Prototipo funcional</span>
            </div>
          </div>
        </div>

        {/* Data info */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Database size={16} color="#8b5cf6" />
            <h2 className={styles.cardTitle}>Almacenamiento de datos</h2>
          </div>
          <div className={styles.infoList}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Motor de almacenamiento</span>
              <span className={styles.infoValue}>localStorage (navegador)</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Productos registrados</span>
              <span className={styles.infoValue}>{productCount}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Movimientos registrados</span>
              <span className={styles.infoValue}>{movementCount}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Backend / BD real</span>
              <span className={styles.naText}>No implementado (MVP)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className={styles.dangerCard}>
        <div className={styles.dangerHeader}>
          <Trash2 size={16} color="#ef4444" />
          <h2 className={styles.dangerTitle}>Zona de riesgo</h2>
        </div>
        <p className={styles.dangerDesc}>
          Esta acción eliminará <strong>todos los productos y movimientos</strong> del localStorage y recargará los datos semilla originales de AR EATS. Esta operación no se puede deshacer.
        </p>
        <button className={styles.resetBtn} onClick={onReset}>
          <RefreshCw size={15} />
          Restablecer datos semilla
        </button>
      </div>

      <div className={styles.notice}>
        <p className={styles.noticeText}>
          ⚠️ <strong>Nota del desarrollador:</strong> Este prototipo representa la fase inicial de desarrollo del módulo de inventario de StockFlow ERP. Las funcionalidades de autenticación, backend, base de datos en la nube y módulos adicionales (compras, ventas, RRHH) se implementarán en etapas posteriores del proyecto.
        </p>
      </div>
    </div>
  );
};

export default Configuration;
