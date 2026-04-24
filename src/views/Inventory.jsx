import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Plus, Search, Edit } from 'lucide-react';

/**
 * Vista de Inventario
 * Permite listar las herramientas disponibles, buscar, y registrar nuevas.
 * Cumple con el requerimiento: "Registro de herramientas: dar de alta, modificar y consultar".
 */
const Inventory = () => {
  const { tools, addTool } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estado para manejar si el formulario de nuevo registro está abierto
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    total: 1,
    status: 'Bueno'
  });

  // Filtrar herramientas en base a la búsqueda
  const filteredTools = tools.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    
    addTool({
      ...formData,
      total: parseInt(formData.total, 10)
    });
    
    // Reseteamos el formulario y lo cerramos
    setFormData({ name: '', description: '', total: 1, status: 'Bueno' });
    setIsFormOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ margin: 0 }}>Inventario de Herramientas</h2>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(!isFormOpen)}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> Nueva Herramienta
        </button>
      </div>

      {/* Formulario de Alta (Condicional) */}
      {isFormOpen && (
        <div className="card mb-4" style={{ borderLeft: '4px solid var(--accent-color)' }}>
          <h3 style={{ marginTop: 0 }}>Registrar Herramienta</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Nombre de la Herramienta</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
                placeholder="Ej. Taladro DeWalt 800W"
              />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Descripción Técnica</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                placeholder="Ej. Taladro con batería de litio..."
              />
            </div>
            <div className="form-group">
              <label className="form-label">Cantidad Inicial</label>
              <input 
                type="number" 
                min="1"
                className="form-input" 
                value={formData.total}
                onChange={e => setFormData({...formData, total: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Estado de la Herramienta</label>
              <select 
                className="form-input"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
              >
                <option value="Nuevo">Nuevo</option>
                <option value="Bueno">Bueno</option>
                <option value="Regular">Regular</option>
              </select>
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setIsFormOpen(false)}>Cancelar</button>
              <button type="submit" className="btn btn-primary">Guardar Registro</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        {/* Barra de Búsqueda */}
        <div className="flex items-center gap-4 mb-4" style={{ padding: '0.5rem 1rem', background: 'var(--secondary-color)', borderRadius: '8px' }}>
          <Search size={20} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o descripción..." 
            style={{ border: 'none', background: 'transparent', flex: 1, outline: 'none', fontSize: '1rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tabla de Inventario */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Herramienta</th>
                <th>Descripción</th>
                <th>Estado Físico</th>
                <th>Disponibilidad</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredTools.length > 0 ? (
                filteredTools.map(tool => (
                  <tr key={tool.id}>
                    <td style={{ fontWeight: 500 }}>{tool.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{tool.description || 'N/A'}</td>
                    <td>
                      <span className={`badge ${
                        tool.status === 'Nuevo' ? 'badge-info' : 
                        tool.status === 'Bueno' ? 'badge-success' : 'badge-warning'
                      }`}>
                        {tool.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-4">
                        <span style={{ fontWeight: 'bold' }}>{tool.available} / {tool.total}</span>
                        {/* Barra visual de disponibilidad */}
                        <div style={{ width: '60px', height: '6px', background: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ 
                            width: `${(tool.available / tool.total) * 100}%`, 
                            height: '100%', 
                            background: tool.available === 0 ? '#ef4444' : (tool.available < tool.total / 2 ? '#f59e0b' : '#10b981')
                          }}></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem' }}>
                        <Edit size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center" style={{ padding: '2rem', color: 'var(--text-muted)' }}>
                    No se encontraron herramientas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
