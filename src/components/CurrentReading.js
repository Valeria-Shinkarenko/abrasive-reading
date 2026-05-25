import React from 'react';

function CurrentReading() {
  const books = [
    { title: "Геологические были. Записки геолога", author: "Гений Карпов", reason: "Живые рассказы из жизни полевых геологов — отличное начало для знакомства с профессией." },
    { title: "Вулканы", author: "Александр Белоусов", reason: "После недавних событий на Камчатке особенно актуально." },
    { title: "Занимательная геология", author: "А. Е. Ферсман", reason: "Классика, которую стоит прочитать каждому." }
  ];

  return (
    <div className="reading-page">
      <h1>📖 Что читаем сейчас</h1>
      <p>Актуальные книги клуба для совместного обсуждения.</p>
      
      {books.map((book, index) => (
        <div className="reading-card" key={index}>
          <h3>{book.title}</h3>
          <p className="reading-author">{book.author}</p>
          <p className="reading-reason">📌 {book.reason}</p>
          <button onClick={() => alert(`Присоединяйтесь к обсуждению книги "${book.title}" в нашем Telegram-канале!`)}>
            Обсуждаем в клубе →
          </button>
        </div>
      ))}
    </div>
  );
}

export default CurrentReading;