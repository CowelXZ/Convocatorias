import React, { useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ChevronDown,
} from 'lucide-react';
import type { Product, Category } from '../types';
import { getStockStatus, formatCurrency, formatDate } from '../utils/helpers';
import styles from './InventoryTable.module.css';

interface InventoryTableProps {
  products: Product[];
  onAdd: () => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

const CATEGORIES: (Category | 'Todas')[] = [
  'Todas',
  'Insumos alimenticios',
  'Bebidas',
  'Limpieza',
  'Empaque',
  'Equipo operativo',
];

const InventoryTable: React.FC<InventoryTableProps> = ({
  products,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'Todas'>('Todas');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    const matchSearch = p.nombre.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'Todas' || p.categoria === categoryFilter;
    return matchSearch && matchCat;
  });

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      onDelete(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
    }
  };

  const statusLabel = (p: Product) => {
    const s = getStockStatus(p);
    if (s === 'out') return <span className={styles.tagOut}>Sin stock</span>;
    if (s === 'low') return <span className={styles.tagLow}>Stock bajo</span>;
    return <span className={styles.tagOk}>Suficiente</span>;
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Inventario de productos</h1>
          <p className={styles.subtitle}>{filtered.length} de {products.length} productos</p>
        </div>
        <button className={styles.addBtn} onClick={onAdd}>
          <Plus size={16} />
          Agregar producto
        </button>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.selectWrap}>
          <select
            className={styles.select}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as Category | 'Todas')}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <ChevronDown size={14} className={styles.chevron} />
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Stock actual</th>
              <th>Stock mín.</th>
              <th>Unidad</th>
              <th>Costo unit.</th>
              <th>Proveedor</th>
              <th>Actualización</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={10} className={styles.emptyRow}>
                  No se encontraron productos con los filtros actuales.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className={styles.row}>
                  <td className={styles.nameCell}>{p.nombre}</td>
                  <td>
                    <span className={styles.catTag}>{p.categoria}</span>
                  </td>
                  <td className={styles.stockCell}>
                    <span
                      className={
                        getStockStatus(p) === 'out'
                          ? styles.stockOut
                          : getStockStatus(p) === 'low'
                          ? styles.stockLow
                          : styles.stockOk
                      }
                    >
                      {p.stockActual}
                    </span>
                  </td>
                  <td className={styles.muted}>{p.stockMinimo}</td>
                  <td className={styles.muted}>{p.unidad}</td>
                  <td>{formatCurrency(p.costoUnitario)}</td>
                  <td className={styles.providerCell}>{p.proveedor}</td>
                  <td className={styles.muted}>{formatDate(p.fechaActualizacion)}</td>
                  <td>{statusLabel(p)}</td>
                  <td>
                    <div className={styles.actions}>
                      <button
                        className={styles.editBtn}
                        onClick={() => onEdit(p)}
                        title="Editar"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className={`${styles.deleteBtn} ${deleteConfirm === p.id ? styles.deleteBtnConfirm : ''}`}
                        onClick={() => handleDelete(p.id)}
                        title={deleteConfirm === p.id ? 'Confirmar eliminación' : 'Eliminar'}
                      >
                        <Trash2 size={14} />
                        {deleteConfirm === p.id && <span>¿Confirmar?</span>}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
