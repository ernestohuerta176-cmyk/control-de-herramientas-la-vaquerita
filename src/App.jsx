import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './hooks/useAppContext';
import Navbar from './components/Navbar';

// Importación de las vistas (se crearán a continuación)
import Dashboard from './views/Dashboard';
import Inventory from './views/Inventory';
import Loans from './views/Loans';
import Employees from './views/Employees';

/**
 * Componente Raíz de la Aplicación
 * Configura el enrutamiento y el proveedor de estado global (Context)
 */
function App() {
  return (
    // AppProvider envuelve toda la app para que cualquier componente 
    // pueda acceder fácilmente a los datos y funciones CRUD
    <AppProvider>
      {/* Router maneja la navegación sin recargar la página (Single Page Application) */}
      <Router>
        <div className="app-layout">
          {/* El Navbar siempre visible en la parte superior */}
          <Navbar />
          
          {/* Contenedor principal donde se inyectan las diferentes pantallas */}
          <main className="main-content container mt-4 mb-4">
            <Routes>
              {/* Rutas hacia los distintos módulos solicitados */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/loans" element={<Loans />} />
              <Route path="/employees" element={<Employees />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
