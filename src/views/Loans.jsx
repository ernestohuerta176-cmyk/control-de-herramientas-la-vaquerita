import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { RefreshCcw, HandPlatter, Check } from 'lucide-react';

/**
 * Vista de Préstamos
 * Control y seguimiento de préstamos de herramientas.
 * Permite registrar un prestamo y realizar devoluciones.
 */
const Loans = () => {
  const { tools, employees, loans, createLoan, returnLoan } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Estado para el formulario de nuevo préstamo
  const [formData, setFormData] = useState({
    toolId: '',
    employeeId: '',
    days: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.toolId || !formData.employeeId) {
      setErrorMsg('Debe seleccionar herramienta y empleado.');
      return;
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + parseInt(formData.days, 10));

    const success = createLoan(formData.toolId, formData.employeeId, dueDate);
    if (!success) {
      setErrorMsg('La herramienta seleccionada no tiene disponibilidad en este momento.');
      return;
    }

    setFormData({ toolId: '', employeeId: '', days: 1 });
    setErrorMsg('');
    setIsFormOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ margin: 0 }}>Control de Préstamos</h2>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(!isFormOpen)}>
          <HandPlatter size={18} style={{ marginRight: '0.5rem' }} /> Nuevo Préstamo
        </button>
      </div>

      {isFormOpen && (
        <div className="card mb-4" style={{ borderLeft: '4px solid var(--accent-color)' }}>
          <h3 style={{ marginTop: 0 }}>Registrar Salida de Herramienta</h3>
          {errorMsg && <div style={{ color: '#dc2626', marginBottom: '1rem', backgroundColor: '#fee2e2', padding: '0.5rem', borderRadius: '4px' }}>{errorMsg}</div>}
          
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label className="form-label">Herramienta</label>
              <select 
                className="form-input"
                value={formData.toolId}
                onChange={e => setFormData({...formData, toolId: e.target.value})}
                required
              >
                <option value="">-- Seleccionar --</option>
                {tools.map(t => (
                  <option key={t.id} value={t.id} disabled={t.available === 0}>
                    {t.name} ({t.available} disp.)
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Empleado</label>
              <select 
                className="form-input"
                value={formData.employeeId}
                onChange={e => setFormData({...formData, employeeId: e.target.value})}
                required
              >
                <option value="">-- Seleccionar --</option>
                {employees.map(e => (
                  <option key={e.id} value={e.id}>{e.name} - {e.area}</option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Días Estimados de Préstamo</label>
              <input 
                type="number" 
                min="1"
                className="form-input" 
                value={formData.days}
                onChange={e => setFormData({...formData, days: e.target.value})}
                required
              />
            </div>

            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => { setIsFormOpen(false); setErrorMsg('');}}>Cancelar</button>
              <button type="submit" className="btn btn-primary">Registrar Préstamo</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.1rem' }}>Historial de Movimientos</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Herramienta</th>
                <th>Empleado</th>
                <th>Fecha Préstamo</th>
                <th>Fecha Devolución</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {loans.length > 0 ? (
                loans.map(loan => {
                  const tool = tools.find(t => t.id === loan.toolId);
                  const emp = employees.find(e => e.id === loan.employeeId);
                  const isReturned = loan.status === 'Devuelto';

                  return (
                    <tr key={loan.id} style={{ opacity: isReturned ? 0.7 : 1 }}>
                      <td style={{ fontWeight: 500 }}>{tool ? tool.name : 'Herramienta Eliminada'}</td>
                      <td>{emp ? emp.name : 'Empleado Eliminado'}</td>
                      <td>{new Date(loan.loanDate).toLocaleDateString()}</td>
                      <td>
                        {isReturned 
                          ? new Date(loan.returnDate).toLocaleDateString()
                          : `Estimada: ${new Date(loan.dueDate).toLocaleDateString()}`
                        }
                      </td>
                      <td>
                        <span className={`badge ${
                          loan.status === 'Devuelto' ? 'badge-success' : 
                          loan.status === 'Atrasado' ? 'badge-danger' : 'badge-info'
                        }`}>
                          {loan.status}
                        </span>
                      </td>
                      <td>
                        {!isReturned && (
                          <button 
                            className="btn btn-secondary" 
                            style={{ padding: '0.25rem 0.75rem', borderColor: '#10b981', color: '#10b981' }}
                            onClick={() => returnLoan(loan.id)}
                            title="Marcar como Devuelto"
                          >
                            <Check size={16} /> Completar
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="6" className="text-center" style={{ padding: '2rem' }}>No hay historial de préstamos.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Loans;
