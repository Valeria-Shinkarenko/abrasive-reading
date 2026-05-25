import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import BookLibrary from './components/BookLibrary';
import CurrentReading from './components/CurrentReading';
import Recommendations from './components/Recommendations';
import BookReviews from './components/BookReviews';
import Achievements from './components/Achievements';

// ===== Компоненты страниц =====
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

function News() {
  return (
    <div>
      <h1>📰 Новости клуба</h1>
      <div className="news-item">
        <h3>🔥 Новая книга — «История одной экспедиции»</h3>
        <p>Присоединяйтесь к обсуждению книги об экспедиции Владимира Обручева. Встреча в субботу в 18:00.</p>
      </div>
      <div className="news-item">
        <h3>🌋 Лекция о вулканах Камчатки</h3>
        <p>Приглашенный геолог-вулканолог расскажет о последних экспедициях на Камчатку.</p>
      </div>
      <div className="news-item">
        <h3>📖 Новинки геологической литературы</h3>
        <p>Обзор новых научно-популярных книг по минералогии и палеонтологии.</p>
      </div>
    </div>
  );
}

function About() {
  const team = [
    "Кравченко А. П.",
    "Недогонов И. Е.",
    "Шинкаренко В. С."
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
        {team.map((name, index) => (
          <div className="team-card" key={index}>
            <div className="team-name">{name}</div>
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

function Contact() {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');

  return (
    <div>
      <h1>📞 Обратная связь</h1>
      <div className="contact-info">
        <p><strong>📱 Телефон:</strong> +7 908 517 50 43</p>
        <p><strong>💬 WhatsApp:</strong> +7 908 517 50 43</p>
        <p><strong>✈️ Telegram:</strong> @abrasive_reading</p>
        <p><strong>📧 Email:</strong> club@abrasive-reading.ru</p>
      </div>
      
      <h3>✉️ Форма для отправки вопроса:</h3>
      <div className="contact-form">
        <input 
          type="text" 
          placeholder="Ваше имя" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
        <textarea 
          rows="4" 
          placeholder="Ваш вопрос..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={() => alert(`Спасибо, ${name || 'гость'}! Ваше сообщение отправлено.`)}>
          Отправить
        </button>
      </div>
    </div>
  );
}

function Products() {
  const products = [
    { name: 'Клубная карта на месяц', desc: 'Участие во всех встречах клуба', price: '1000 ₽' },
    { name: 'Годовая подписка', desc: 'Доступ к закрытым материалам и скидки', price: '9000 ₽' },
    { name: 'Тематическая лекция', desc: 'Приглашенный геолог-специалист', price: 'от 5000 ₽' },
    { name: 'Книга месяца', desc: 'Подборка и доставка геологической литературы', price: 'от 800 ₽' },
    { name: 'Консультация геолога', desc: 'Профессиональная консультация онлайн', price: '1500 ₽/час' }
  ];

  return (
    <div>
      <h1>📖 Продукты и услуги</h1>
      <table className="products-table">
        <thead>
          <tr><th>Услуга/Продукт</th><th>Описание</th><th>Цена</th></tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>
              <td>{product.name}</td>
              <td>{product.desc}</td>
              <td>{product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ===== Компонент выпадающего меню =====
function DropdownMenu({ title, items }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="dropdown" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="dropdown-btn">{title} ▼</button>
      {isOpen && (
        <div className="dropdown-content">
          {items.map((item, index) => (
            <Link key={index} to={item.link} onClick={() => setIsOpen(false)}>{item.name}</Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ===== Главный компонент App =====
function App() {
  const menuStructure = [
    { name: '🏠 Главная', link: '/', dropdown: [] },
    { 
      name: '📖 О нас', 
      link: '#', 
      dropdown: [
        { name: 'О клубе', link: '/about' },
        { name: 'Достижения', link: '/achievements' }
      ] 
    },
    { name: '📰 Новости', link: '/news', dropdown: [] },
    { 
      name: '📚 Книги', 
      link: '#', 
      dropdown: [
        { name: 'Что читаем сейчас', link: '/current-reading' },
        { name: 'Рекомендации', link: '/recommendations' },
        { name: 'Наша библиотека', link: '/library' },
        { name: 'Обзоры книг', link: '/reviews' }
      ] 
    },
    { name: '💎 Услуги', link: '/products', dropdown: [] },
    { name: '📞 Контакты', link: '/contact', dropdown: [] }
  ];

  return (
    <Router basename="/abrasive-reading">
      <div className="app">
        <div className="header-logo">
          <div className="logo-content">
            <span className="logo-icon">📚</span>
            <div>
              <h1>Абразивное чтение</h1>
              <p>Книжный клуб геологической литературы</p>
            </div>
          </div>
        </div>

        <div className="main-layout">
          <div className="left-column">
            <div className="main-menu">
              <h3>📋 Меню</h3>
              {menuStructure.map((item, index) => (
                item.dropdown.length > 0 ? (
                  <DropdownMenu key={index} title={item.name} items={item.dropdown} />
                ) : (
                  <Link key={index} to={item.link} className="menu-link">{item.name}</Link>
                )
              ))}
            </div>
            <div className="left-banners">
              <div className="banner-item">
                <span>🎁</span>
                <div>Скидка 20% на годовую подписку до конца месяца!</div>
              </div>
              <div className="banner-item">
                <span>📢</span>
                <div>Приведи друга — получи книгу в подарок</div>
              </div>
              <div className="banner-item">
                <span>⭐</span>
                <div>Новым участникам — первая лекция бесплатно</div>
              </div>
            </div>
          </div>

          <div className="center-column">
            <div className="content-area">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/news" element={<News />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/products" element={<Products />} />
                <Route path="/library" element={<BookLibrary />} />
                <Route path="/current-reading" element={<CurrentReading />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/reviews" element={<BookReviews />} />
                <Route path="/achievements" element={<Achievements />} />
              </Routes>
            </div>
          </div>

          <div className="right-column">
            <div className="tag-cloud">
              <h3>🏷️ Облако тегов</h3>
              <div className="tags">
                <span className="tag">геология</span>
                <span className="tag">экспедиции</span>
                <span className="tag">минералы</span>
                <span className="tag">палеонтология</span>
                <span className="tag">вулканы</span>
                <span className="tag">тектоника</span>
                <span className="tag">кристаллы</span>
                <span className="tag">нефть</span>
                <span className="tag">мемуары</span>
                <span className="tag">научпоп</span>
                <span className="tag">приключения</span>
                <span className="tag">энциклопедия</span>
              </div>
            </div>
            <div className="right-banners">
              <div className="banner-card">
                <h4>📖 Книга месяца</h4>
                <p>«Геологические были» со скидкой 30%</p>
                <button onClick={() => window.location.href = '/contact'}>Узнать</button>
              </div>
              <div className="banner-card">
                <h4>🎥 Видеолекции</h4>
                <p>Доступ к архиву лекций для участников</p>
              <a 
               href="https://teach-in.ru/" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="banner-link"
               >
               Перейти на Teach-in.ru →
               </a>
               </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-contacts">
            <span>📞 +7 908 517 50 43</span>
            <span>💬 WhatsApp: +7 908 517 50 43</span>
            <span>✈️ Telegram: @abrasive_reading</span>
            <span>📧 club@abrasive-reading.ru</span>
          </div>
          <div className="footer-copyright">
            <p>© 2026 Книжный клуб «Абразивное чтение». Все права защищены.</p>
            <p>При использовании материалов ссылка на сайт обязательна.</p>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;