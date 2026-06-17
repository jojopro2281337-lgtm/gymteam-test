document.addEventListener('DOMContentLoaded', () => {
  const chooseBtn = document.querySelector('[data-action="choose-program"]');
  const returnBtn = document.querySelector('[data-action="return-form"]');
  const detailBtns = document.querySelectorAll('[data-action="details"]');

  if (chooseBtn) {
    chooseBtn.addEventListener('click', () => {
      alert('Выберите программу тренировок!\n\nПрокрутите вниз до раздела «Тренировки дома» и нажмите «Подробнее» на интересующей программе.');
    });
  }

  if (returnBtn) {
    returnBtn.addEventListener('click', () => {
      alert('Вернуть форму\n\nПрисоединяйтесь к 580 000+ учениц Кати Усмановой и начните тренироваться уже сегодня!');
    });
  }

  detailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const program = btn.dataset.program || 'Программа';
      alert(`Программа «${program}»\n\nПодробная информация о программе скоро будет доступна. Оставьте заявку для бесплатной консультации!`);
    });
  });
});
