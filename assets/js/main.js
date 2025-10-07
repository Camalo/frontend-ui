document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM полностью загружен');
  // Здесь можно писать JS для верстки
});

// По ID
const header = document.getElementById('header');

// По селектору
const btn = document.querySelector('.btn');
const items = document.querySelectorAll('.item'); // NodeList

header.classList.add('active');       // добавить класс
header.classList.remove('hidden');    // удалить класс
header.classList.toggle('open');      // переключить класс
header.classList.contains('active');  // true / false

header.textContent = 'Привет!';      // изменить текст
header.innerHTML = '<b>Жирный текст</b>'; // вставить HTML

header.style.color = 'red';
header.style.display = 'none';
header.style.backgroundColor = '#eee';

btn.addEventListener('click', () => {
    header.classList.toggle('active'); // при клике меняем класс
});

// предотвращение отправки формы
const form = document.querySelector('form');
form.addEventListener('submit', e => {
    e.preventDefault();
    console.log('Форма не отправлена');
});

function scrollToElement(selector, offset = 0, duration = 500) {
    const target = document.querySelector(selector);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Использование:
document.querySelector('#scrollBtn').addEventListener('click', () => {
    scrollToElement('#section2', -50); // скролл к секции с отступом -50px
});

// Пример строки JSON
const jsonString = '{"name":"Alex","age":25}';

// Преобразуем в объект
const obj = JSON.parse(jsonString);
console.log(obj.name); // Alex
console.log(obj.age);  // 25

// Обратное преобразование в строку
const str = JSON.stringify(obj);
console.log(str); // '{"name":"Alex","age":25}'

// Доступ к атрибутам и свойствам
const link = document.querySelector('#link');
console.log(link.getAttribute('href'));  // атрибут href
link.setAttribute('target', '_blank');   // установить атрибут

const checkbox = document.querySelector('#checkbox');
console.log(checkbox.checked);           // свойство checked
checkbox.checked = true;                 // установить значение