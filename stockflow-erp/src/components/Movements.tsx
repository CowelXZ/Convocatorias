import React, { useState } from 'react';
import { ArrowDownCircle, ArrowUpCircle, ChevronDown, TrendingDown, TrendingUp } from 'lucide-react';
import type { Product, Movement, MovementType } from '../types';
import { generateId, getTodayISO, formatDate, formatCurrency } from '../utils/helpers';
import styles from './Movements.module.css';

interface MovementsProps {
  products: Product[];
  movements: Movement[];
  onMovement: (movement: Movement, updatedProduct: Product) => void;
}

const Movements: React.FC<MovementsProps> = ({ products, movements, onMovement }) => {
  const [productId, setProductId] = useState('');
  const [tipo, setTipo] = useState<MovementType>('Entrada');
  const [cantidad, setCantidad] = useState('');
  const [motivo, setMotivo] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!productId) e.productId = 'Selecciona un producto';
    const qty = parseFloat(cantidad);
    if (!cantidad || isNaN(qty) || qty <= 0) e.cantidad = 'Ingresa una cantidad válida mayor a 0';
    if (!motivo.trim()) e.motivo = 'El motivo es requerido';

    const prod = products.find((p) => p.id === productId);
    if (prod && tipo === 'Salida' && qty > prod.stockActual) {
      e.cantidad = `Stock insuficiente (disponible: ${prod.stockActual} ${prod.unidad})`;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const prod = products.find((p) => p.id === productId)!;
    const qty = parseFloat(cantidad);
    const stockAnterior = prod.stockActual;
    const stockNuevo = tipo === 'Entrada' ? stockAnterior + qty : stockAnterior - qty;

    const movement: Movement = {
      id: generateId('mov'),
      productId: prod.id,
      productName: prod.nombre,
      tipo,
      cantidad: qty,
      motivo: motivo.trim(),
      fecha: new Date().toISOString(),
      stockAnterior,
      stockNuevo,
    };

    const updatedProduct: Product = {
      ...prod,
      stockActual: stockNuevo,
      fechaActualizacion: getTodayISO(),
    };

    onMovement(movement, updatedProduct);
    setProductId('');
    setCantidad('');
    setMotivo('');
    setErrors({});
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const recentMovements = [...movements].reverse();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Registro de movimientos</h1>
        <p className={styles.subtitle}>Entradas y salidas de inventario</p>
      </div>

      <div className={styles.layout}>
        {/* Form */}
        <div className={styles.formCard}>
          <h2 className={styles.cardTitle}>Nuevo movimiento</h2>

          {success && (
            <div className={styles.successAlert}>
              ✓ Movimiento registrado exitosamente
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Type toggle */}
            <div className={styles.field}>
              <label className={styles.label}>Tipo de movimiento</label>
              <div className={styles.typeToggle}>
                <button
                  type="button"
                  className={`${styles.typeBtn} ${tipo === 'Entrada' ? styles.typeBtnIn : ''}`}
                  onClick={() => setTipo('Entrada')}
                >
                  <ArrowDownCircle size={16} />
                  Entrada
                </button>
                <button
                  type="button"
                  className={`${styles.typeBtn} ${tipo === 'Salida' ? styles.typeBtnOut : ''}`}
                  onClick={() => setTipo('Salida')}
                >
                  <ArrowUpCircle size={16} />
                  Salida
                </button>
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Producto</label>
              <div className={styles.selectWrap}>
                <select
                  className={`${styles.select} ${errors.productId ? styles.inputError : ''}`}
                  value={productId}
                  onChange={(e) => {
                    setProductId(e.target.value);
                    if (errors.productId) setErrors((p) => ({ ...p, productId: '' }));
                  }}
                >
                  <option value="">— Seleccionar producto —</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombre} (Stock: {p.stockActual} {p.unidad})
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className={styles.chevron} />
              </div>
              {errors.productId && <span className={styles.errorMsg}>{errors.productId}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Cantidad</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                className={`${styles.input} ${errors.cantidad ? styles.inputError : ''}`}
                value={cantidad}
                onChange={(e) => {
                  setCantidad(e.target.value);
                  if (errors.cantidad) setErrors((p) => ({ ...p, cantidad: '' }));
                }}
                placeholder="0"
              />
              {errors.cantidad && <span className={styles.errorMsg}>{errors.cantidad}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Motivo</label>
              <input
                type="text"
                className={`${styles.input} ${errors.motivo ? styles.inputError : ''}`}
                value={motivo}
                onChange={(e) => {
                  setMotivo(e.target.value);
                  if (errors.motivo) setErrors((p) => ({ ...p, motivo: '' }));
                }}
                placeholder="Ej. Compra a proveedor, Consumo del día..."
              />
              {errors.motivo && <span className={styles.errorMsg}>{errors.motivo}</span>}
            </div>

            <button type="submit" className={`${styles.submitBtn} ${tipo === 'Salida' ? styles.submitBtnOut : ''}`}>
              {tipo === 'Entrada' ? <ArrowDownCircle size={16} /> : <ArrowUpCircle size={16} />}
              Registrar {tipo}
            </button>
          </form>
        </div>

        {/* History Table */}
        <div className={styles.historyCard}>
          <h2 className={styles.cardTitle}>
            Historial de movimientos
            <span className={styles.countBadge}>{movements.length}</span>
          </h2>

          {recentMovements.length === 0 ? (
            <p className={styles.emptyNote}>
              No hay movimientos registrados. Usa el formulario para registrar el primero.
            </p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Stock ant.</th>
                    <th>Stock nuevo</th>
                    <th>Motivo</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMovements.map((m) => (
                    <tr key={m.id} className={styles.row}>
                      <td>
                        <div className={styles.typePill}>
                          {m.tipo === 'Entrada' ? (
                            <span className={styles.pillIn}>
                              <TrendingUp size={12} /> Entrada
                            </span>
                          ) : (
                            <span className={styles.pillOut}>
                              <TrendingDown size={12} /> Salida
                            </span>
                          )}
                        </div>
                      </td>
                      <td className={styles.nameCell}>{m.productName}</td>
                      <td className={m.tipo === 'Entrada' ? styles.qtyIn : styles.qtyOut}>
                        {m.tipo === 'Entrada' ? '+' : '-'}{m.cantidad}
                      </td>
                      <td className={styles.muted}>{m.stockAnterior}</td>
                      <td className={styles.bold}>{m.stockNuevo}</td>
                      <td className={styles.motivoCell}>{m.motivo}</td>
                      <td className={styles.muted}>{formatDate(m.fecha.split('T')[0])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Movements;
