import React from 'react';

function Products() {
  return (
    <div>
      <h1>Продукты и услуги</h1>
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead style={{ background: '#D2691E', color: 'white' }}>
          <tr><th>Услуга/Продукт</th><th>Описание</th><th>Цена</th></tr>
        </thead>
        <tbody>
          <tr><td>Клубная карта на месяц</td><td>Участие во всех встречах клуба</td><td>1000 ₽</td></tr>
          <tr><td>Годовая подписка</td><td>Доступ к закрытым материалам и скидки на мероприятия</td><td>9000 ₽</td></tr>
          <tr><td>Тематическая лекция</td><td>Приглашенный геолог</td><td>от 5000 ₽</td></tr>
          <tr><td>Книга месяца</td><td>Подборка и доставка геологической литературы</td><td>от 800 ₽</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export default Products;