import React, { createContext, useContext, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';
import { initialTools, initialEmployees, initialLoans } from '../utils/mockData';

// Creamos el contexto que albergará toda nuestra lógica de negocio
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Inicialización de Estados
  // Usamos useLocalStorage para garantizar que la info no se pierda al recargar la página.
  const [tools, setTools] = useLocalStorage('vaquerita_tools', initialTools);
  const [employees, setEmployees] = useLocalStorage('vaquerita_employees', initialEmployees);
  const [loans, setLoans] = useLocalStorage('vaquerita_loans', initialLoans);

  // --- LÓGICA DE HERRAMIENTAS ---
  
  // Agregar una nueva herramienta
  const addTool = (tool) => {
    const newTool = { ...tool, id: Date.now().toString(), available: tool.total };
    setTools([...tools, newTool]);
  };

  // Editar herramienta existente
  const updateTool = (id, updatedTool) => {
    setTools(tools.map(t => t.id === id ? { ...t, ...updatedTool } : t));
  };


  // --- LÓGICA DE EMPLEADOS ---

  const addEmployee = (employee) => {
    const newEmployee = { ...employee, id: Date.now().toString() };
    setEmployees([...employees, newEmployee]);
  };

  const updateEmployee = (id, updatedEmployee) => {
    setEmployees(employees.map(e => e.id === id ? { ...e, ...updatedEmployee } : e));
  };


  // --- LÓGICA DE PRÉSTAMOS ---

  // Realizar un nuevo préstamo
  const createLoan = (toolId, employeeId, dueDate) => {
    // Validar si hay herramientas disponibles
    const tool = tools.find(t => t.id === toolId);
    if (!tool || tool.available <= 0) return false; // Falla silenciosa o manejar error

    const newLoan = {
      id: Date.now().toString(),
      toolId,
      employeeId,
      loanDate: new Date().toISOString(),
      dueDate: new Date(dueDate).toISOString(),
      returnDate: null,
      status: 'Activo'
    };

    // Actualizar la cantidad disponible de la herramienta prestada
    const newTools = tools.map(t => 
      t.id === toolId ? { ...t, available: t.available - 1 } : t
    );

    setTools(newTools);
    setLoans([newLoan, ...loans]); // Lo agregamos al inicio para verlo primero
    return true; // Éxito
  };

  // Devolver un préstamo
  const returnLoan = (loanId) => {
    const loanToReturn = loans.find(l => l.id === loanId);
    if (!loanToReturn || loanToReturn.status === 'Devuelto') return;

    // Actualizar el estado del préstamo
    const currentLoans = loans.map(l => {
      if (l.id === loanId) {
        return { ...l, returnDate: new Date().toISOString(), status: 'Devuelto' };
      }
      return l;
    });

    // Incrementar en 1 la disponibilidad de la herramienta
    const currentTools = tools.map(t => {
      if (t.id === loanToReturn.toolId) {
        return { ...t, available: t.available + 1 };
      }
      return t;
    });

    setLoans(currentLoans);
    setTools(currentTools);
  };

  // Efecto para verificar periódicamente préstamos atrasados
  useEffect(() => {
    const checkOverdue = () => {
      let changed = false;
      const updatedLoans = loans.map(loan => {
        if (loan.status === 'Activo' && new Date(loan.dueDate) < new Date()) {
          changed = true;
          return { ...loan, status: 'Atrasado' };
        }
        return loan;
      });
      if (changed) setLoans(updatedLoans);
    };

    // Revisar al cargar
    checkOverdue();
  }, [loans, setLoans]);

  // Exponer valores y funciones al árbol de componentes
  return (
    <AppContext.Provider value={{
      tools, addTool, updateTool,
      employees, addEmployee, updateEmployee,
      loans, createLoan, returnLoan
    }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook personalizado para usar el contexto de manera sencilla
export const useAppContext = () => useContext(AppContext);
