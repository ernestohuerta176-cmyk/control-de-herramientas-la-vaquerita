/**
 * Datos iniciales para la aplicación "Productos Lácteos La Vaquerita".
 * Se usan para popular el LocalStorage la primera vez que se carga la aplicación,
 * brindando una experiencia "lista para usar" sin necesidad de backend puro.
 */

export const initialTools = [
    { id: '1', name: 'Taladro Percutor DeWalt', description: 'Taladro de 800W, incluye brocas básicas.', total: 2, available: 2, status: 'Bueno' },
    { id: '2', name: 'Juego de Llaves Allen', description: 'Llaves hexagonales milimétricas.', total: 5, available: 4, status: 'Bueno' },
    { id: '3', name: 'Multímetro Digital Truper', description: 'Medición de voltaje, corriente y resistencia.', total: 3, available: 3, status: 'Bueno' },
    { id: '4', name: 'Casco de Seguridad', description: 'Casco protector de carcasa amarilla.', total: 10, available: 8, status: 'Bueno' },
    { id: '5', name: 'Botas Dieléctricas (Talla 27)', description: 'Botas de seguridad con suela aislante.', total: 4, available: 4, status: 'Bueno' },
    { id: '6', name: 'Cinturón de Seguridad', description: 'Arnés para trabajo en alturas.', total: 2, available: 2, status: 'Regular' }
  ];
  
  export const initialEmployees = [
    { id: '1', name: 'Ernesto Huerta', area: 'Sistemas', position: 'Técnico de Informática' },
    { id: '2', name: 'Carlos Mendoza', area: 'Mantenimiento', position: 'Jefe de Cuadrilla' },
    { id: '3', name: 'Ana Gómez', area: 'Producción', position: 'Operadora de Máquina' },
    { id: '4', name: 'Luis Fernández', area: 'Inventario', position: 'Auditor de Calidad' }
  ];
  
  export const initialLoans = [
    { 
      id: '1', 
      toolId: '2', 
      employeeId: '2', 
      loanDate: new Date(Date.now() - 86400000 * 2).toISOString(), // Hace 2 días
      dueDate: new Date(Date.now() + 86400000 * 2).toISOString(), // Dentro de 2 días
      returnDate: null, 
      status: 'Activo' 
    },
    { 
      id: '2', 
      toolId: '4', 
      employeeId: '3', 
      loanDate: new Date(Date.now() - 86400000 * 5).toISOString(), 
      dueDate: new Date(Date.now() - 86400000 * 1).toISOString(), // Venció hace 1 día
      returnDate: null, 
      status: 'Atrasado' 
    },
    { 
      id: '3', 
      toolId: '4', 
      employeeId: '2', 
      loanDate: new Date(Date.now() - 86400000 * 10).toISOString(), 
      dueDate: new Date(Date.now() - 86400000 * 5).toISOString(), 
      returnDate: new Date(Date.now() - 86400000 * 6).toISOString(), 
      status: 'Devuelto' 
    }
  ];
  
