import React from 'react';

function Recommendations() {
  const weeks = [
    { week: "1-я неделя", book: "История Земли", author: "Роберт Хейзен", tag: "🌍 Научпоп" },
    { week: "2-я неделя", book: "Алмазы. Пленники горных пород", author: "В. И. Буканов", tag: "💎 Минералы" },
    { week: "3-я неделя", book: "Затерянный мир Колымы", author: "Александр Горячко", tag: "⛰️ Мемуары" },
    { week: "4-я неделя", book: "Путешествие к центру Земли", author: "Жюль Верн", tag: "🚀 Приключения" }
  ];

  return (
    <div className="recommendations-page">
      <h1>📅 Рекомендации на месяц</h1>
      <p>4 книги — 4 недели для вдохновения и новых открытий.</p>
      
      <div className="weeks-grid">
        {weeks.map((item, index) => (
          <div className="week-card" key={index}>
            <div className="week-number">{item.week}</div>
            <h3>{item.book}</h3>
            <p className="week-author">{item.author}</p>
            <span className="week-tag">{item.tag}</span>
            <button className="week-btn" onClick={() => alert(`Рекомендуем прочитать "${item.book}" на этой неделе!`)}>
              Добавить в список
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recommendations;