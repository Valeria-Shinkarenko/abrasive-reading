import React from 'react';

function Achievements() {
  const achievements = [
    { year: "2024", title: "Основание клуба", desc: "Создан книжный клуб «Абразивное чтение» с 10 участниками" },
    { year: "2024", title: "Первая лекция", desc: "Проведена лекция геолога-вулканолога" },
    { year: "2024", title: "50 участников", desc: "Telegram-сообщество достигло 50 человек" },
    { year: "2025", title: "12 книжных клубов", desc: "Проведено 12 встреч по обсуждению книг" },
    { year: "2025", title: "Встреча с учёным", desc: "Организована встреча с доктором геолого-минералогических наук" },
    { year: "2025", title: "Обзоры литературы", desc: "Выпущено 3 совместных обзора геологической литературы" },
    { year: "2026", title: "Запуск сайта", desc: "Создан официальный сайт клуба" },
    { year: "2026", title: "100 участников", desc: "Сообщество выросло до 100 человек" }
  ];

  return (
    <div className="achievements-page">
      <h1>🏆 Достижения клуба «Абразивное чтение»</h1>
      <p>Наша гордость — это сообщество увлечённых людей и результаты нашей работы.</p>
      
      <div className="achievements-timeline">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <div className="achievement-year">{item.year}</div>
            <div className="achievement-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Achievements;