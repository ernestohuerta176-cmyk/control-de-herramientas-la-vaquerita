import React from 'react';
import { NavLink } from 'react-router-dom';
import { Wrench, Users, RefreshCcw, LayoutDashboard, Menu } from 'lucide-react';
import logo from '../assets/logo.png';
import './Navbar.css';

/**
 * Componente Navbar Principal
 * Proporciona navegación a través de las diferentes secciones del sistema.
 */
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container container flex justify-between items-center">
        {/* Logo de la empresa */}
        <div className="navbar-logo flex items-center gap-4">
          <div className="logo-icon">
            <img src={logo} alt="La Vaquerita Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div>
            <h1 style={{color: 'white', marginBottom: 0, fontSize: '1.25rem'}}>La Vaquerita</h1>
            <span style={{color: '#93c5fd', fontSize: '0.8rem'}}>Control de Almacén</span>
          </div>
        </div>

        {/* Enlaces de Navegación usando react-router-dom */}
        {/* NavLink añade automáticamente la clase 'active' cuando la ruta coincide */}
        <div className="navbar-links flex gap-4">
          <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} end>
            <LayoutDashboard size={18} /> Resumen
          </NavLink>
          <NavLink to="/inventory" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Wrench size={18} /> Inventario
          </NavLink>
          <NavLink to="/loans" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <RefreshCcw size={18} /> Préstamos
          </NavLink>
          <NavLink to="/employees" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={18} /> Personal
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
