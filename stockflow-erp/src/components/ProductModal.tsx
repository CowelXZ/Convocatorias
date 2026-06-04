import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Product, Category, Unit } from '../types';
import { generateId, getTodayISO } from '../utils/helpers';
import styles from './ProductModal.module.css';

interface ProductModalProps {
  product?: Product | null;
  onSave: (product: Product) => void;
  onClose: () => void;
}

const CATEGORIES: Category[] = [
  'Insumos alimenticios',
  'Bebidas',
  'Limpieza',
  'Empaque',
  'Equipo operativo',
];

const UNITS: Unit[] = ['kg', 'litro', 'pieza', 'caja', 'paquete'];

const emptyForm = (): Omit<Product, 'id'> => ({
  nombre: '',
  categoria: 'Insumos alimenticios',
  unidad: 'kg',
  stockActual: 0,
  stockMinimo: 0,
  costoUnitario: 0,
  proveedor: '',
  fechaActualizacion: getTodayISO(),
});

const ProductModal: React.FC<ProductModalProps> = ({ product, onSave, onClose }) => {
  const [form, setForm] = useState<Omit<Product, 'id'>>(
    product ? { ...product } : emptyForm()
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre no puede estar vacío';
    if (form.stockActual < 0) e.stockActual = 'El stock no puede ser negativo';
    if (form.stockMinimo < 0) e.stockMinimo = 'El stock mínimo no puede ser negativo';
    if (form.costoUnitario < 0) e.costoUnitario = 'El costo no puede ser negativo';
    if (!form.proveedor.trim()) e.proveedor = 'El proveedor es requerido';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        ['stockActual', 'stockMinimo', 'costoUnitario'].includes(name)
          ? parseFloat(value) || 0
          : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const saved: Product = {
      ...form,
      id: product?.id ?? generateId('prod'),
      fechaActualizacion: getTodayISO(),
    };
    setTimeout(() => {
      onSave(saved);
      setSaving(false);
    }, 300);
  };

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div>
            <h2 className={styles.modalTitle}>
              {product ? 'Editar producto' : 'Agregar producto'}
            </h2>
            <p className={styles.modalSub}>
              {product ? `Editando: ${product.nombre}` : 'Completa los datos del nuevo producto'}
            </p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.grid2}>
            <div className={styles.field}>
              <label className={styles.label}>Nombre del producto *</label>
              <input
                name="nombre"
                className={`${styles.input} ${errors.nombre ? styles.inputError : ''}`}
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej. Arroz largo"
                autoFocus
              />
              {errors.nombre && <span className={styles.errorMsg}>{errors.nombre}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Proveedor *</label>
              <input
                name="proveedor"
                className={`${styles.input} ${errors.proveedor ? styles.inputError : ''}`}
                value={form.proveedor}
                onChange={handleChange}
                placeholder="Nombre del proveedor"
              />
              {errors.proveedor && <span className={styles.errorMsg}>{errors.proveedor}</span>}
            </div>
          </div>

          <div className={styles.grid2}>
            <div className={styles.field}>
              <label className={styles.label}>Categoría</label>
              <select name="categoria" className={styles.select} value={form.categoria} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Unidad de medida</label>
              <select name="unidad" className={styles.select} value={form.unidad} onChange={handleChange}>
                {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>

          <div className={styles.grid3}>
            <div className={styles.field}>
              <label className={styles.label}>Stock actual</label>
              <input
                name="stockActual"
                type="number"
                min="0"
                step="0.01"
                className={`${styles.input} ${errors.stockActual ? styles.inputError : ''}`}
                value={form.stockActual}
                onChange={handleChange}
              />
              {errors.stockActual && <span className={styles.errorMsg}>{errors.stockActual}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Stock mínimo</label>
              <input
                name="stockMinimo"
                type="number"
                min="0"
                step="0.01"
                className={`${styles.input} ${errors.stockMinimo ? styles.inputError : ''}`}
                value={form.stockMinimo}
                onChange={handleChange}
              />
              {errors.stockMinimo && <span className={styles.errorMsg}>{errors.stockMinimo}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Costo unitario (MXN)</label>
              <input
                name="costoUnitario"
                type="number"
                min="0"
                step="0.01"
                className={`${styles.input} ${errors.costoUnitario ? styles.inputError : ''}`}
                value={form.costoUnitario}
                onChange={handleChange}
              />
              {errors.costoUnitario && <span className={styles.errorMsg}>{errors.costoUnitario}</span>}
            </div>
          </div>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={styles.saveBtn} disabled={saving}>
              {saving ? 'Guardando...' : product ? 'Guardar cambios' : 'Agregar producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
