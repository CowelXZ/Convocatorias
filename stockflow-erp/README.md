# StockFlow ERP

## Descripción

**StockFlow ERP** es un sistema de planificación de recursos empresariales (ERP) modular en la nube, diseñado para PyMEs del sector alimentario y comercial. Este repositorio contiene el prototipo funcional del **Módulo de Inventario**, desarrollado como caso piloto para **AR EATS Comedores Industriales**.

> ⚠️ **Este prototipo representa la fase inicial de desarrollo del módulo de inventario de StockFlow ERP.**  
> Los datos se almacenan localmente en el navegador (localStorage). No se requiere backend ni base de datos real.

---

## Estado del proyecto

| Ítem | Estado |
|---|---|
| Versión | v0.1.0 |
| Etapa | MVP — Prototipo funcional |
| Caso piloto | AR EATS Comedores Industriales |
| Módulo activo | Inventario |
| Backend | No implementado (fase futura) |
| Autenticación | No implementada (fase futura) |

---

## Stack tecnológico

- **React 18** + **Vite**
- **TypeScript**
- **CSS Modules** (sin Tailwind)
- **lucide-react** para iconografía
- **localStorage** para persistencia de datos

---

## Cómo instalar

```bash
# Clona o descarga el proyecto
cd stockflow-erp

# Instala las dependencias
npm install
```

---

## Cómo ejecutar

```bash
npm run dev
```

Abre tu navegador en **http://localhost:5173**

---

## Funcionalidades implementadas

### 📊 Dashboard
- Tarjetas de resumen: total de productos, stock bajo, valor estimado del inventario, movimientos
- Alertas visuales de productos con stock bajo o sin stock
- Tabla de últimos movimientos registrados
- Banner de estado del sistema: "MVP en desarrollo"

### 📦 Módulo de Inventario (CRUD completo)
- Tabla de productos con todos los campos
- **Agregar** producto con validaciones
- **Editar** producto existente
- **Eliminar** producto (con confirmación)
- **Buscar** por nombre
- **Filtrar** por categoría
- Etiquetas visuales de estado: Stock suficiente / Stock bajo / Sin stock

### 🔄 Movimientos de stock
- Registro de entradas y salidas de inventario
- Selección de producto, tipo, cantidad y motivo
- Actualización automática del stock del producto
- Validación: no permite salida mayor al stock disponible
- Historial completo de movimientos en tabla

### 📈 Reportes
- Valor total del inventario
- Producto con mayor stock
- Producto con menor stock
- Lista de productos con stock bajo/sin stock
- Valor de inventario por categoría (barras visuales)
- **Recomendación automática**: costo estimado de reposición

### ⚙️ Configuración
- Información del sistema
- Estado del almacenamiento
- Opción para restablecer datos semilla de AR EATS

---

## Datos semilla (AR EATS)

| Producto | Categoría | Unidad | Stock | Mínimo | Costo |
|---|---|---|---|---|---|
| Arroz | Insumos alimenticios | kg | 35 | 20 | $28 |
| Pollo | Insumos alimenticios | kg | 12 | 25 | $95 |
| Aceite vegetal | Insumos alimenticios | litro | 8 | 10 | $42 |
| Servilletas | Empaque | paquete | 50 | 15 | $18 |
| Detergente | Limpieza | litro | 6 | 12 | $35 |
| Charolas biodegradables | Empaque | caja | 4 | 10 | $120 |

---

## Estructura del proyecto

```
stockflow-erp/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx / .module.css
│   │   ├── Dashboard.tsx / .module.css
│   │   ├── InventoryTable.tsx / .module.css
│   │   ├── ProductModal.tsx / .module.css
│   │   ├── Movements.tsx / .module.css
│   │   ├── Reports.tsx / .module.css
│   │   └── Configuration.tsx / .module.css
│   ├── data/
│   │   └── seedData.ts
│   ├── utils/
│   │   ├── storage.ts
│   │   └── helpers.ts
│   ├── types.ts
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

---

## Nota del desarrollador

> Este prototipo representa la fase inicial de desarrollo del módulo de inventario de StockFlow ERP.  
> Fue desarrollado como parte de una convocatoria de emprendimiento para demostrar la viabilidad técnica del proyecto con el caso piloto **AR EATS Comedores Industriales**.
