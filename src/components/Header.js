import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{
      background: '#D2691E',
      textAlign: 'center',
      padding: '15px',
      color: 'white',
      height: '8vh'
    }}>
      <h1>📚 Абразивное чтение</h1>
      <p>Книжный клуб геологической литературы</p>
    </header>
  );
}

export default Header;