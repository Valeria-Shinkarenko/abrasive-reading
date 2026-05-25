import React, { useState } from 'react';

function Contact() {
  const [message, setMessage] = useState('');

  return (
    <div>
      <h1>Обратная связь</h1>
      <p><strong>Телефон:</strong> +7 908 517 50 43</p>
      <p><strong>WhatsApp:</strong> +7 908 517 50 43</p>
      <p><strong>Telegram:</strong> @abrasive_reading</p>
      
      <h3>Форма для отправки вопроса:</h3>
      <textarea 
        rows="4" 
        cols="50" 
        placeholder="Ваш вопрос..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <br />
      <button onClick={() => alert('Сообщение отправлено (демо-режим)')}>Отправить</button>
    </div>
  );
}

export default Contact;