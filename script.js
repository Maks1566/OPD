// Главные переменные
let currentDate = new Date();
let homeworkList = JSON.parse(localStorage.getItem('homework')) || [];

// Элементы DOM
const calendarEl = document.getElementById('calendar');
const modalEl = document.getElementById('modal');
const formEl = document.getElementById('homeworkForm');

// Открыть модальное окно
document.getElementById('addBtn').onclick = () => modalEl.style.display = 'block';
// Закрыть модальное окно
document.querySelector('.close').onclick = () => modalEl.style.display = 'none';

// Генерация календаря
function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    calendarEl.innerHTML = '';

    // Заголовок (Месяц и Год)
    const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    const header = document.createElement('h2');
    header.textContent = `${monthNames[month]} ${year}`;
    calendarEl.appendChild(header);

    // Дни недели
    const daysOfWeek = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    daysOfWeek.forEach(day => {
        const dayEl = document.createElement('div');
        dayEl.className = 'day-of-week';
        dayEl.textContent = day;
        calendarEl.appendChild(dayEl);
    });

    // Пустые ячейки до первого дня
    for (let i = 0; i < (firstDay.getDay() + 6) % 7; i++) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'day empty';
        calendarEl.appendChild(emptyEl);
    }

    // Дни месяца
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'day';
        dayEl.textContent = day;

        // Проверяем, есть ли задания на этот день
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayHomework = homeworkList.filter(hw => hw.dueDate === dateStr);

        if (dayHomework.length > 0) {
            dayEl.classList.add('has-homework');
            const badge = document.createElement('span');
            badge.className = 'homework-badge';
            badge.textContent = dayHomework.length;
            dayEl.appendChild(badge);
        }

        // При клике на день показываем задания
        dayEl.onclick = () => showHomeworkForDay(dateStr);
        calendarEl.appendChild(dayEl);
    }
}

// Показать задания на выбранный день
function showHomeworkForDay(dateStr) {
    const dayHomework = homeworkList.filter(hw => hw.dueDate === dateStr);
    alert(`Задания на ${dateStr}:\n` + dayHomework.map(hw => `- ${hw.subject}: ${hw.description}`).join('\n') || 'Заданий нет.');
}

// Обработка формы
formEl.onsubmit = (e) => {
    e.preventDefault();
    const newHomework = {
        id: Date.now(), // Простой способ получить уникальный ID
        subject: document.getElementById('subject').value,
        description: document.getElementById('description').value,
        dueDate: document.getElementById('dueDate').value
    };

    homeworkList.push(newHomework);
    localStorage.setItem('homework', JSON.stringify(homeworkList)); // Сохраняем в LocalStorage
    renderCalendar(); // Перерисовываем календарь
    modalEl.style.display = 'none'; // Закрываем модалку
    formEl.reset(); // Очищаем форму
};

// Инициализация
renderCalendar();