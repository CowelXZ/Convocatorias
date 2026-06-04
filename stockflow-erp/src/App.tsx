import { useState, useEffect } from 'react';
import type { Product, Movement, ActiveView } from './types';
import { getProducts, saveProducts, getMovements, saveMovements } from './utils/storage';
import { seedProducts } from './data/seedData';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InventoryTable from './components/InventoryTable';
import ProductModal from './components/ProductModal';
import Movements from './components/Movements';
import Reports from './components/Reports';
import Configuration from './components/Configuration';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Initialize data from localStorage or seed
  useEffect(() => {
    const stored = getProducts();
    if (stored.length === 0) {
      saveProducts(seedProducts);
      setProducts(seedProducts);
    } else {
      setProducts(stored);
    }
    setMovements(getMovements());
  }, []);

  const handleSaveProduct = (product: Product) => {
    const exists = products.some((p) => p.id === product.id);
    const updated = exists
      ? products.map((p) => (p.id === product.id ? product : p))
      : [...products, product];
    setProducts(updated);
    saveProducts(updated);
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    saveProducts(updated);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleMovement = (movement: Movement, updatedProduct: Product) => {
    const updatedProducts = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    const updatedMovements = [...movements, movement];
    setProducts(updatedProducts);
    setMovements(updatedMovements);
    saveProducts(updatedProducts);
    saveMovements(updatedMovements);
  };

  const handleReset = () => {
    if (window.confirm('¿Seguro que deseas restablecer todos los datos al estado inicial de AR EATS?')) {
      saveProducts(seedProducts);
      saveMovements([]);
      setProducts(seedProducts);
      setMovements([]);
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            products={products}
            movements={movements}
            onNavigate={(view) => setActiveView(view)}
          />
        );
      case 'inventario':
        return (
          <InventoryTable
            products={products}
            onAdd={handleOpenAdd}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteProduct}
          />
        );
      case 'movimientos':
        return (
          <Movements
            products={products}
            movements={movements}
            onMovement={handleMovement}
          />
        );
      case 'reportes':
        return <Reports products={products} />;
      case 'configuracion':
        return (
          <Configuration
            onReset={handleReset}
            productCount={products.length}
            movementCount={movements.length}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="app-main">
        {renderView()}
      </main>

      {modalOpen && (
        <ProductModal
          product={editingProduct}
          onSave={handleSaveProduct}
          onClose={() => {
            setModalOpen(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
