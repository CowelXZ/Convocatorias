import React from 'react';
import {
  LayoutDashboard,
  Package,
  ArrowLeftRight,
  BarChart2,
  Settings,
  Zap,
} from 'lucide-react';
import type { ActiveView } from '../types';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
}

const navItems: { id: ActiveView; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'inventario', label: 'Inventario', icon: <Package size={18} /> },
  { id: 'movimientos', label: 'Movimientos', icon: <ArrowLeftRight size={18} /> },
  { id: 'reportes', label: 'Reportes', icon: <BarChart2 size={18} /> },
  { id: 'configuracion', label: 'Configuración', icon: <Settings size={18} /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          <Zap size={20} />
        </div>
        <div>
          <span className={styles.brandName}>StockFlow</span>
          <span className={styles.brandSuffix}> ERP</span>
        </div>
      </div>

      <div className={styles.badges}>
        <span className={styles.badge}>MVP en desarrollo</span>
        <span className={styles.badgePilot}>Piloto: AR EATS</span>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navLabel}>MÓDULOS</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`${styles.navItem} ${activeView === item.id ? styles.navItemActive : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className={styles.footer}>
        <p className={styles.footerText}>Prototipo funcional</p>
        <p className={styles.footerSub}>Módulo Inventario v0.1</p>
      </div>
    </aside>
  );
};

export default Sidebar;
