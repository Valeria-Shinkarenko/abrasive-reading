import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li style={{ margin: '15px 0' }}><Link to="/" style={{ color: '#333', textDecoration: 'none' }}>Главная</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/news" style={{ color: '#333', textDecoration: 'none' }}>Новости</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/about" style={{ color: '#333', textDecoration: 'none' }}>О клубе</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/library" style={{ color: '#333', textDecoration: 'none' }}>Библиотека</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/current-reading" style={{ color: '#333', textDecoration: 'none' }}>Что читаем</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/recommendations" style={{ color: '#333', textDecoration: 'none' }}>Рекомендации</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/reviews" style={{ color: '#333', textDecoration: 'none' }}>Обзоры</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/products" style={{ color: '#333', textDecoration: 'none' }}>Услуги</Link></li>
        <li style={{ margin: '15px 0' }}><Link to="/contact" style={{ color: '#333', textDecoration: 'none' }}>Контакты</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;