import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Wrench, AlertTriangle, CheckCircle, Package } from 'lucide-react';

/**
 * Vista de Dashboard
 * Muestra un resumen general del estado del inventario y los préstamos.
 * 
 * Cumple con el objetivo: "generar reportes del estado del inventario en tiempo real".
 */
const Dashboard = () => {
  // Extraemos los datos globales del contexto
  const { tools, loans } = useAppContext();

  // --- CÁLCULO DE ESTADÍSTICAS ---
  const totalTools = tools.reduce((acc, curr) => acc + curr.total, 0);
  const availableTools = tools.reduce((acc, curr) => acc + curr.available, 0);
  
  const activeLoans = loans.filter(l => l.status === 'Activo').length;
  const overdueLoans = loans.filter(l => l.status === 'Atrasado').length;

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Resumen del Almacén</h2>
      
      {/* Tarjetas de estadísticas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        <div className="card flex items-center justify-between">
          <div>
            <span className="form-label">Total Herramientas</span>
            <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalTools}</span>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#e0e7ff', borderRadius: '50%', color: '#4f46e5' }}>
            <Package size={32} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <span className="form-label">Disponibles</span>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#059669' }}>{availableTools}</span>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#d1fae5', borderRadius: '50%', color: '#059669' }}>
            <CheckCircle size={32} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <span className="form-label">Préstamos Activos</span>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{activeLoans}</span>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#dbeafe', borderRadius: '50%', color: '#2563eb' }}>
            <Wrench size={32} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <span className="form-label">Préstamos Atrasados</span>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc2626' }}>{overdueLoans}</span>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '50%', color: '#dc2626' }}>
            <AlertTriangle size={32} />
          </div>
        </div>

      </div>

      {/* Alertas Rápidas - Para llamar la atención sobre problemas */}
      {overdueLoans > 0 && (
        <div className="card" style={{ borderLeft: '4px solid #dc2626', backgroundColor: '#fef2f2' }}>
          <h3 style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={20} /> Atención Requerida
          </h3>
          <p style={{ color: '#7f1d1d' }}>
            Existen <strong>{overdueLoans}</strong> préstamos que han excedido su fecha de devolución estimada.
            Por favor, revisa el módulo de préstamos para hacer seguimiento con el personal responsable.
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
