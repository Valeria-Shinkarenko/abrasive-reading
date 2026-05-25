import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  
  return (
    <div>
      <h2>Добро пожаловать в клуб «Абразивное чтение»!</h2>
      <p>Мы — сообщество любителей геологической литературы. Читаем и обсуждаем:</p>
      <ul>
        <li>Научно-популярные книги о Земле</li>
        <li>Биографии великих геологов</li>
        <li>Мемуары участников экспедиций</li>
      </ul>
      
      {/* Книга месяца с перенаправлением */}
      <div className="book-of-month" onClick={() => navigate('/contact')}>
        <div className="book-month-icon">📖</div>
        <div className="book-month-info">
          <h3>🔥 Книга месяца: «Геологические были. Записки геолога»</h3>
          <p>Гений Карпов — Нажмите, чтобы узнать о встрече клуба →</p>
        </div>
      </div>
    </div>
  );
}

export default Home;