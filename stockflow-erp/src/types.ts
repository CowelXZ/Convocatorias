export type Category =
  | 'Insumos alimenticios'
  | 'Bebidas'
  | 'Limpieza'
  | 'Empaque'
  | 'Equipo operativo';

export type Unit = 'kg' | 'litro' | 'pieza' | 'caja' | 'paquete';

export type StockStatus = 'sufficient' | 'low' | 'out';

export type MovementType = 'Entrada' | 'Salida';

export type ActiveView =
  | 'dashboard'
  | 'inventario'
  | 'movimientos'
  | 'reportes'
  | 'configuracion';

export interface Product {
  id: string;
  nombre: string;
  categoria: Category;
  unidad: Unit;
  stockActual: number;
  stockMinimo: number;
  costoUnitario: number;
  proveedor: string;
  fechaActualizacion: string;
}

export interface Movement {
  id: string;
  productId: string;
  productName: string;
  tipo: MovementType;
  cantidad: number;
  motivo: string;
  fecha: string;
  stockAnterior: number;
  stockNuevo: number;
}
