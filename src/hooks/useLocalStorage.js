import { useState, useEffect } from 'react';

/**
 * Hook personalizado para manejar el estado sincronizado con LocalStorage.
 * Esto cumple con el requerimiento de almacenamiento persistente de datos.
 * 
 * @param {string} key La llave bajo la cual se guardarán los datos en el LocalStorage.
 * @param {any} initialValue El valor inicial si no existe nada en el LocalStorage.
 * @returns {[any, Function]} Un arreglo con el estado actual y la función para actualizarlo.
 */
function useLocalStorage(key, initialValue) {
  // Inicializa el estado leyendo de LocalStorage, o usando el valor inicial
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error leyendo de LocalStorage para la key "${key}":`, error);
      return initialValue;
    }
  });

  // Efecto para escuchar si el valor cambia y guardarlo en el LocalStorage
  const setValue = (value) => {
    try {
      // Permite que value sea una función (comportamiento estándar de useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Guardar el estado
      setStoredValue(valueToStore);
      // Guardar en LocalStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error guardando en LocalStorage para la key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
