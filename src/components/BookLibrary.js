import React, { useState } from 'react';

function BookLibrary() {
  const [selectedGenre, setSelectedGenre] = useState('все');
  const [selectedTag, setSelectedTag] = useState('все');

  const books = [
    { title: "Геологические были. Записки геолога", author: "Гений Карпов", genre: "Мемуары", tags: ["экспедиции", "тайга", "геологи"] },
    { title: "Занимательная геология", author: "А. Е. Ферсман", genre: "Научпоп", tags: ["минералы", "геология", "наука"] },
    { title: "История Земли", author: "Роберт Хейзен", genre: "Научпоп", tags: ["земля", "эволюция", "планета"] },
    { title: "Геология в картинках", author: "И. А. Резанов", genre: "Энциклопедия", tags: ["иллюстрации", "геология", "образование"] },
    { title: "Вулканы", author: "Александр Белоусов", genre: "Научпоп", tags: ["вулканы", "камчатка", "извержения"] },
    { title: "Путешествие к центру Земли", author: "Жюль Верн", genre: "Приключения", tags: ["путешествия", "фантастика", "земля"] },
    { title: "Краткая история почти всего на свете", author: "Билл Брайсон", genre: "Научпоп", tags: ["наука", "история", "земля"] },
    { title: "Алмазы. Пленники горных пород", author: "В. И. Буканов", genre: "Научпоп", tags: ["алмазы", "минералы", "драгоценности"] },
    { title: "Геология на пальцах", author: "Алексей Бобров", genre: "Научпоп", tags: ["геология", "доступно", "образование"] },
    { title: "Ледниковые периоды", author: "М. А. Шишкина", genre: "Научпоп", tags: ["ледники", "климат", "мамонты"] },
    { title: "Затерянный мир Колымы", author: "Александр Горячко", genre: "Мемуары", tags: ["экспедиции", "колыма", "север"] },
    { title: "Минералы. Иллюстрированный гид", author: "Д. В. Семенов", genre: "Энциклопедия", tags: ["минералы", "иллюстрации", "камни"] },
    { title: "Песчаник", author: "Джон Макфи", genre: "Научпоп", tags: ["геология", "америка", "путешествия"] },
    { title: "Тепло Земли", author: "И. С. Козлов", genre: "Научпоп", tags: ["геотермалия", "энергия", "земля"] },
    { title: "Большая энциклопедия геологии", author: "Коллектив авторов", genre: "Энциклопедия", tags: ["энциклопедия", "геология", "справочник"] },
    { title: "Земля без людей", author: "Алан Вайсман", genre: "Научпоп", tags: ["экология", "будущее", "природа"] },
    { title: "Метеориты", author: "К. Г. Левин", genre: "Научпоп", tags: ["метеориты", "космос", "камни"] },
    { title: "В песках Африки", author: "Сергей Смирнов", genre: "Мемуары", tags: ["африка", "экспедиции", "геологи"] },
    { title: "Шпион среди песков", author: "Грэм Хэнкок", genre: "Приключения", tags: ["археология", "тайны", "пустыня"] },
    { title: "Нефть. Люди, которые изменили мир", author: "Коллектив авторов", genre: "История", tags: ["нефть", "биографии", "геологи"] }
  ];

  // Все теги из книг
  const allTags = ['все', ...new Set(books.flatMap(book => book.tags))];
  
  // Жанры
  const genres = ['все', ...new Set(books.map(book => book.genre))];

  // Фильтрация
  const filteredBooks = books.filter(book => {
    const matchGenre = selectedGenre === 'все' || book.genre === selectedGenre;
    const matchTag = selectedTag === 'все' || book.tags.includes(selectedTag);
    return matchGenre && matchTag;
  });

  return (
    <div className="book-library">
      <h1>📚 Библиотека «Абразивного чтения»</h1>
      <p className="library-description">20 книг о геологии, экспедициях и науке о Земле</p>
      
      {/* Фильтр по жанрам */}
      <div className="filter-section">
        <div className="filter-group">
          <span className="filter-label">Жанр:</span>
          <div className="filter-buttons">
            {genres.map(genre => (
              <button key={genre} className={`filter-btn ${selectedGenre === genre ? 'active' : ''}`} onClick={() => setSelectedGenre(genre)}>
                {genre}
              </button>
            ))}
          </div>
        </div>
        
        <div className="filter-group">
          <span className="filter-label">Теги:</span>
          <div className="filter-buttons tags-filter">
            {allTags.map(tag => (
              <button key={tag} className={`tag-filter-btn ${selectedTag === tag ? 'active' : ''}`} onClick={() => setSelectedTag(tag)}>
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="books-count">📖 Найдено книг: {filteredBooks.length}</div>
      
      <div className="books-grid">
        {filteredBooks.map((book, index) => (
          <div className="book-card" key={index}>
            <div className="book-icon">📖</div>
            <div className="book-info">
              <h3>{book.title}</h3>
              <p className="book-author">{book.author}</p>
              <span className="book-genre">{book.genre}</span>
              <div className="book-tags">
                {book.tags.map(tag => <span key={tag} className="mini-tag">#{tag}</span>)}
              </div>
              <p className="book-description">Краткое описание: увлекательная книга о {book.tags.join(', ')}.</p>
              <button className="book-btn" onClick={() => alert(`Книга "${book.title}" добавлена в список для чтения!`)}>
                Хочу прочитать
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredBooks.length === 0 && (
        <div className="no-books">😕 Книг не найдено. Измените фильтры.</div>
      )}
    </div>
  );
}

export default BookLibrary;