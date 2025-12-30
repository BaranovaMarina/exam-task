const VARIANT = 2;

const variants = [
    [
        { id: 1, title: "Веб-розробка", subtitle: "Основи HTML та CSS", sortLabel: "Пріоритет", sortValue: 95, available: true },
        { id: 2, title: "JavaScript", subtitle: "Основи програмування", sortLabel: "Пріоритет", sortValue: 88, available: true },
        { id: 3, title: "React", subtitle: "Сучасні фреймворки", sortLabel: "Пріоритет", sortValue: 75, available: false },
        { id: 4, title: "Node.js", subtitle: "Серверна розробка", sortLabel: "Пріоритет", sortValue: 82, available: true }
    ],
    [
        { id: 1, title: "Алгоритми", subtitle: "Структури даних", sortLabel: "Рівень", sortValue: 90, available: true },
        { id: 2, title: "Бази даних", subtitle: "SQL та NoSQL", sortLabel: "Рівень", sortValue: 85, available: true },
        { id: 3, title: "Машинне навчання", subtitle: "AI та ML", sortLabel: "Рівень", sortValue: 70, available: false },
        { id: 4, title: "Кібербезпека", subtitle: "Захист даних", sortLabel: "Рівень", sortValue: 78, available: true },
        { id: 5, title: "Cloud Computing", subtitle: "Хмарні технології", sortLabel: "Рівень", sortValue: 65, available: false }
    ],
    [
        { id: 1, title: "Python", subtitle: "Основи програмування", sortLabel: "Оцінка", sortValue: 92, available: true },
        { id: 2, title: "Java", subtitle: "Об'єктно-орієнтоване програмування", sortLabel: "Оцінка", sortValue: 87, available: true },
        { id: 3, title: "C++", subtitle: "Системне програмування", sortLabel: "Оцінка", sortValue: 80, available: false }
    ],
];

const data = variants[VARIANT - 1] || [
    { id: 1, title: "Алгоритми", subtitle: "Структури даних", sortLabel: "Рівень", sortValue: 90, available: true },
    { id: 2, title: "Бази даних", subtitle: "SQL та NoSQL", sortLabel: "Рівень", sortValue: 85, available: true },
    { id: 3, title: "Машинне навчання", subtitle: "AI та ML", sortLabel: "Рівень", sortValue: 70, available: false },
    { id: 4, title: "Кібербезпека", subtitle: "Захист даних", sortLabel: "Рівень", sortValue: 78, available: true },
    { id: 5, title: "Cloud Computing", subtitle: "Хмарні технології", sortLabel: "Рівень", sortValue: 65, available: false }
];

let currentData = [...data];

const titleEl = document.getElementById('title');
const subtitleEl = document.getElementById('subtitle');
const cardsContainer = document.getElementById('cards');
const sortBtn = document.getElementById('sortBtn');
const onlyAvailableCheckbox = document.getElementById('onlyAvailable');
const countEl = document.getElementById('count');
const emptyMessage = document.getElementById('empty-message');

titleEl.textContent = "Баранова Марина";
subtitleEl.textContent = `ІН-32/1, варіант ${VARIANT}`;

function renderCards() {
    cardsContainer.innerHTML = '';

    let filteredData = currentData;
    
    if (onlyAvailableCheckbox.checked) {
        filteredData = currentData.filter(item => item.available === true);
    }

    if (filteredData.length === 0) {
        emptyMessage.style.display = 'block';
        countEl.textContent = 'Показано: 0 елементів';
        return;
    } else {
        emptyMessage.style.display = 'none';
    }

    filteredData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';

        const title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = item.title;

        const subtitle = document.createElement('div');
        subtitle.className = 'card-subtitle';
        subtitle.textContent = item.subtitle;

        const sortInfo = document.createElement('div');
        sortInfo.className = 'card-sort';
        sortInfo.innerHTML = `<strong>${item.sortLabel}:</strong> ${item.sortValue}`;

        const status = document.createElement('div');
        status.className = 'card-status';
        
        if (item.available) {
            status.classList.add('available');
            status.textContent = 'Доступно';
        } else {
            status.classList.add('not-available');
            status.textContent = 'Недоступно';
        }

        card.appendChild(title);
        card.appendChild(subtitle);
        card.appendChild(sortInfo);
        card.appendChild(status);

        cardsContainer.appendChild(card);
    });

    countEl.textContent = `Показано: ${filteredData.length} елементів`;
}

function sortCards() {
    currentData.sort((a, b) => b.sortValue - a.sortValue);
    
    renderCards();
}

sortBtn.addEventListener('click', sortCards);
onlyAvailableCheckbox.addEventListener('change', renderCards);

renderCards();