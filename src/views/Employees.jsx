import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Plus, UserPlus } from 'lucide-react';

/**
 * Vista de Empleados
 * Permite gestionar el catálogo de personal autorizado para recibir herramientas.
 */
const Employees = () => {
  const { employees, addEmployee } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    area: 'Almacén',
    position: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    
    addEmployee(formData);
    setFormData({ name: '', area: 'Almacén', position: '' });
    setIsFormOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ margin: 0 }}>Gestión de Personal</h2>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(!isFormOpen)}>
          <UserPlus size={18} style={{ marginRight: '0.5rem' }} /> Nuevo Empleado
        </button>
      </div>

      {isFormOpen && (
        <div className="card mb-4" style={{ borderLeft: '4px solid var(--accent-color)' }}>
          <h3 style={{ marginTop: 0 }}>Registrar Empleado</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Nombre Completo</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
                placeholder="Ej. Juan Pérez"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Área de Trabajo</label>
              <select 
                className="form-input"
                value={formData.area}
                onChange={e => setFormData({...formData, area: e.target.value})}
              >
                <option value="Sistemas">Sistemas</option>
                <option value="Mantenimiento">Mantenimiento</option>
                <option value="Producción">Producción</option>
                <option value="Almacén">Almacén</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Cargo</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.position}
                onChange={e => setFormData({...formData, position: e.target.value})}
                required
                placeholder="Ej. Técnico"
              />
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setIsFormOpen(false)}>Cancelar</button>
              <button type="submit" className="btn btn-primary">Guardar</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID Lógica</th>
                <th>Nombre</th>
                <th>Área</th>
                <th>Cargo / Puesto</th>
              </tr>
            </thead>
            <tbody>
              {employees.length > 0 ? (
                employees.map(emp => (
                  <tr key={emp.id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{emp.id.slice(-4)}</td>
                    <td style={{ fontWeight: 500 }}>{emp.name}</td>
                    <td>{emp.area}</td>
                    <td>{emp.position}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center" style={{ padding: '2rem' }}>No hay empleados registrados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Employees;
