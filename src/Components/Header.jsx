import React from 'react'
import { Link } from 'react-router-dom'

export const Header = () => {
  return (
  <nav>
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        gap: '1rem',
      }}
    >
      <li><Link to="/">Inicio</Link></li>
      <li><Link to="/sobre-nosotros">Acerca de</Link></li>
      <li><Link to="/contacto">Contacto</Link></li>
      <li><Link to="/productos">Productos</Link></li>
    </ul>
  </nav>        
  )
}

