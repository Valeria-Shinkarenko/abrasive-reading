import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  const team = [
    { role: "Менеджер проекта", name: "Кравченко А. П." },
    { role: "Технический писатель", name: "Кравченко А. П." },
    { role: "Дизайнер-UX", name: "Недогонов И. Е." },
    { role: "Дизайнер-UI", name: "Недогонов И. Е." },
    { role: "Программист", name: "Шинкаренко В. С." },
    { role: "Верстальщик", name: "Шинкаренко В. С." },
    { role: "Тестировщик", name: "Шинкаренко В. С." },
    { role: "Администратор", name: "Кравченко А. П." }
  ];

  return (
    <div className="about-page">
      <h1>📖 О клубе «Абразивное чтение»</h1>
      <p>Клуб основан в 2024 году группой энтузиастов-геологов и любителей геологической науки.</p>
      
      <h2>Наши цели:</h2>
      <ul>
        <li>Популяризация геологических знаний</li>
        <li>Создание сообщества увлечённых людей</li>
        <li>Поддержка интереса к чтению научно-популярной литературы</li>
      </ul>

      <h2>Наша команда:</h2>
      <div className="team-grid">
        {team.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="team-role">{member.role}</div>
            <div className="team-name">{member.name}</div>
          </div>
        ))}
      </div>

      <div className="achievements-link">
        <Link to="/achievements">
          <button>🏆 Посмотреть достижения клуба →</button>
        </Link>
      </div>
    </div>
  );
}

export default About;