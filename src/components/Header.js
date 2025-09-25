import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{ padding: '1rem', backgroundColor: '#f0f0f0' }}>
      <h1>Web Corporativa</h1>
      <nav>
        <Link to="/">Inicio</Link> |{' '}
        <Link to="/about">Sobre Nosotros</Link> |{' '}
        <Link to="/contact">Contacto</Link> |{' '}
        <Link to="/form">Formulario</Link>
      </nav>
    </header>
  );
};

export default Header;