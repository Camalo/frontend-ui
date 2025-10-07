#### Команды

``` bash
sass public/css/style.scss public/css/style.css
```

#### HTML5

##### Семантическая вёрстка

Семантика — это когда HTML-разметка описывает **смысл** содержимого, а не просто его внешний вид.

| Тег         | Назначение                                                                                                                                                                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<header>`  | Шапка страницы или раздела (обычно содержит логотип, меню, заголовок).                                                                                                                          |
|             | `<header>` описывает **шапку контента**, а не обязательно всей страницы.<br>    <br>Можно использовать отдельные `<header>` **внутри** `<article>`, `<section>` и других блоков.                |
| `<main>`    | Основное содержимое страницы (уникально, 1 на страницу).                                                                                                                                        |
| `<article>` | Независимый контент (новость, пост, карточка товара).                                                                                                                                           |
| `<section>` | Логический раздел страницы, обычно с заголовком.                                                                                                                                                |
|             | Отличие `div` от `section`: <br><br>`<div>` — **универсальный контейнер без смысла**.<br>`<section>` — **семантический блок**, обозначает **логический раздел** страницы (обычно с заголовком). |
| `<aside>`   | Боковая колонка, доп. контент (реклама, виджеты).                                                                                                                                               |
| `<footer>`  | Подвал страницы или раздела (контакты, копирайт).                                                                                                                                               |

- `<div>` — **блочный контейнер без семантического смысла**, просто группа элементов для стилей или скриптов.
- Семантические теги — **имеют семантический смысл**, помогают поисковикам и вспомогательным технологиям понять структуру страницы.

Стоит использовать семантические теги, так как это улучшает SEO, доступность и читаемость кода.

##### Блочные и  строчные элементы

| Значение       | Как ведёт себя элемент                                 |
| -------------- | ------------------------------------------------------ |
| `block`        | Начинается с новой строки, можно задать `width/height` |
| `inline`       | В одну строку, нельзя задать `width/height`            |
| `inline-block` | Как `inline`, но можно задавать размеры                |

| Характеристика     | Блочные<br>`<div>`, <br>`<p>`, <br>`<section>`, <br>`<header>` | Строчные <br>`<span>`,<br>`<a>`, <br>`<strong>`, <br>`<em>` |
| ------------------ | -------------------------------------------------------------- | ----------------------------------------------------------- |
| Занимают           | `width`, `height`, `margin`, `padding`                         | Только ширину содержимого                                   |
| Можно задавать     | Регулярное выражение для проверки ввода                        | Только горизонтальные `padding` и `margin` корректно        |

##### Формы

Формы используются для взаимодействия пользователя с сайтом.

| Атрибут       | Описание                                                                                                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `required`    | Делает поле обязательным для заполнения                                                                                                                                                                     |
| `pattern`     | Регулярное выражение для проверки ввода                                                                                                                                                                     |
| `placeholder` | Текст-подсказка                                                                                                                                                                                             |
| `type`        | Определяет тип поля (`text`, `email`, `password`, `number`, `date`, `checkbox`, и др.)                                                                                                                      |
| `value`       | Значение по умолчанию                                                                                                                                                                                       |
| `name`        | Имя поля (используется при отправке формы)<br><br>Определяет **ключ** (имя параметра), с которым значение поля отправляется на сервер.<br>    <br>Без `name` значение **не отправится** при отправке формы. |

Чем отличается `placeholder` от `value`:
- `placeholder` — Подсказка, исчезает при вводе текста
- `value` — Значение поля по умолчанию, отправляется при submit.

##### SEO

**SEO** — оптимизация для поисковиков.  
**Accessibility (доступность)** — чтобы сайт был понятен людям с ограниченными возможностями (например, скринридеры).

| Атрибут      | Описание                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------ |
| `alt`        | Альтернативный текст для `<img>` (обязательно для SEO и доступности)                       |
| `title`      | Подсказка при наведении, <br><br>Видно пользователю (всплывающая подсказка)                |
| `aria-label` | Используется для доступности (например, описать кнопку без текста)<br><br>Для скринридеров |

##### Новые возможности HTML5

| Атрибут      | Описание                                                                                                      | Пример                                                                                                                                                                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `<video>`    | Встроенное видео                                                                                              | ```<br><video controls width="600"><br>  <source src="video.mp4" type="video/mp4"><br>  Ваш браузер не поддерживает видео.<br></video><br>```<br><br>`controls` — отображает кнопки управления.<br>    <br>Можно добавить несколько `<source>` для разных форматов |
| `<audio>`    | Встроенный звук                                                                                               | `<audio controls src="song.mp3"></audio>`                                                                                                                                                                                                                          |
| `<canvas>`   | Отрисовка графики с помощью JS<br><br>фигуры, <br>линии, <br>тексты;<br>графики диаграммы;<br>игры и анимации | `<canvas id="myCanvas"></canvas>`                                                                                                                                                                                                                                  |
| `<datalist>` | Подсказки в поле ввода                                                                                        | `<input list="cities"><datalist id="cities"><option>Москва</option></datalist>`                                                                                                                                                                                    |
| `<progress>` | Индикатор прогресса                                                                                           | `<progress value="30" max="100"></progress>`                                                                                                                                                                                                                       |

Чем `<video>` отличается от `<iframe>` (YouTube):

| Характеристика | `<video>`                                         | `<iframe>`                                     |
| -------------- | ------------------------------------------------- | ---------------------------------------------- |
| Назначение     | Воспроизводит **локальные видеофайлы**            | Встраивает **внешние плееры** (YouTube, Vimeo) |
| Управление     | Настраивается атрибутами (`controls`, `autoplay`) | Зависит от внешнего сервиса                    |

##### Подключение внешних ресурсов

``` html
<link rel="stylesheet" href="style.css">
```

`rel` — Определяет тип связи (в данном случае — «stylesheet»)

Если не указать `rel="stylesheet"`, браузер не будет воспринимать файл как таблицу стилей.

``` html
<script src="script.js"></script>
<script src="script.js" defer></script>
<script src="script.js" async></script>
```

`defer` — Скрипт загружается параллельно, но выполняется **после полной загрузки HTML**.
`async` — Скрипт загружается и выполняется **асинхронно**, как только готов.

Что произойдёт, если подключить скрипт в `<head>` без `defer`:
- Скрипт **блокирует загрузку HTML**.
- Страница перестаёт рендериться, пока JS не загрузится и не выполнится.
- Это **замедляет загрузку** сайта.


#### CSS3

##### Flexbox и Grid layout

***Flexbox*** — используется для **одномерных** макетов (в строку **или** в столбец).

Свойства контейнера:
- `display: flex;`
- `flex-direction: row | column;`
- `justify-content: start | center | space-between | space-around;`
- `align-items: stretch | center | flex-start | flex-end;`
- `flex-wrap: wrap;`

Свойства дочерних элементов:
- `flex-grow`, `flex-shrink`, `flex-basis`
- Короткая запись: `flex: grow shrink basis`

| Свойство          | Описание                                     |
| ----------------- | -------------------------------------------- |
| `justify-content` | Горизонтальное выравнивание                  |
| `align-items`     | Вертикальное выравнивание                    |
| `align-content`   | Вертикальное выравнивание при переносе строк |
| `flex-wrap`       | Перенос элементов                            |
| `align-self`      | Выравнивание конкретного элемента            |
- `flex-start` — прижато влево
- `center` — по центру
- `flex-end` — вправо
- `space-between` — крайние элементы по краям, остальное между ними
- `space-around` — равные отступы вокруг
- `space-evenly` — равные отступы и по краям, и между элементами


**`flex: 1`**  
Эквивалентно `flex-grow: 1; flex-shrink: 1; flex-basis: 0;`  
→ элемент растягивается, чтобы занять всё доступное пространство.

***Grid Layout*** — используется для **двумерных** макетов (строки **и** столбцы одновременно).

свойства:
- `grid-template-columns` / `grid-template-rows`
- `grid-gap` (или `gap`)
- `justify-items`, `align-items`, `place-items`
- `grid-area` для именованных областей

| Свойство            | Применяется к          | Описание                                                     | Пример значений                                                           |
| ------------------- | ---------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------- |
| **justify-items**   | Элементам внутри ячеек | Горизонтальное выравнивание содержимого каждой ячейки        | `start`, `center`, `end`, `stretch`                                       |
| **align-items**     | Элементам внутри ячеек | Вертикальное выравнивание содержимого каждой ячейки          | `start`, `center`, `end`, `stretch`                                       |
| **place-items**     | Элементам внутри ячеек | Сокращение для `align-items` и `justify-items`               | `center center`, `start end`                                              |
| **justify-content** | Всей сетке             | Горизонтальное выравнивание **всей сетки** внутри контейнера | `start`, `center`, `end`, `space-between`, `space-around`, `space-evenly` |
| **align-content**   | Всей сетке             | Вертикальное выравнивание **всей сетки** внутри контейнера   | `start`, `center`, `end`, `space-between`, `space-around`, `space-evenly` |
| **place-content**   | Всей сетке             | Сокращение для `align-content` и `justify-content`           | `center center`, `space-between start`                                    |
| **justify-self**    | Конкретному элементу   | Горизонтальное выравнивание **одного элемента**              | `start`, `center`, `end`, `stretch`                                       |
| **align-self**      | Конкретному элементу   | Вертикальное выравнивание **одного элемента**                | `start`, `center`, `end`, `stretch`                                       |
| **place-self**      | Конкретному элементу   | Сокращение для `align-self` и `justify-self`                 | `center end`, `start center`                                              |

##### Позиционирование

| Свойство   | Поведение                                                                       |
| ---------- | ------------------------------------------------------------------------------- |
| `static`   | По умолчанию, без позиционирования                                              |
| `relative` | Смещается **от своего исходного положения**, но остаётся в потоке               |
| `absolute` | Смещается **от ближайшего позиционированного родителя**, **выпадает из потока** |
| `fixed`    | Фиксируется относительно окна браузера                                          |
| `sticky`   | Ведёт себя как `relative`, но «прилипает» при скролле                           |

##### Как выровнять элемент по центру горизонтально и вертикально?

Вариант через Flexbox:

``` css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

Вариант через позиционирование:

``` css
.box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

##### Свойство `z-index` и когда оно не работает

Управляет порядком наложения элементов (чем больше — тем выше).
Работает только для позиционированных элементов (position ≠ static).

##### Как реализовать адаптивное меню без JS?

Пример идеи (через `:checked` и `label`):

``` html
<input type="checkbox" id="menu-toggle">
<label for="menu-toggle">☰</label>

<nav>
  <a href="#">Главная</a>
  <a href="#">О нас</a>
</nav>
```

``` css
#menu-toggle { display: none; }
nav { display: none; }
#menu-toggle:checked + label + nav {
  display: block;
}
```

Используется **чекбокс** (`input type="checkbox"`) и **селектор `:checked`**.  
Когда чекбокс активен — показывается меню.

- Клик по `<label>` переключает чекбокс.
- Селектор `#menu-toggle:checked + .menu-btn + .menu` срабатывает,  
    когда чекбокс в состоянии `checked`.
- CSS показывает меню (`display: flex`).

##### Box model

Каждый элемент — это коробка, состоящая из:

```
margin → border → padding → content
```

**`box-sizing: border-box;`** — делает адаптивную вёрстку проще, потому что общая ширина элемента не растёт от padding и border.

##### Псевдоклассы и псевдоэлементы

| Тип                | Примеры                                       | Назначение                       |
| ------------------ | --------------------------------------------- | -------------------------------- |
| **Псевдоклассы**   | `:hover`, `:focus`, `:active`, `:nth-child()` | Описывают **состояние** элемента |
| **Псевдоэлементы** | `::before`, `::after`, `::first-line`         | Создают **виртуальные элементы** |

##### Responsive design (адаптивная вёрстка)

***Media Queries*** — Используются для изменения стилей под разные размеры экранов:

``` css
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}
```

***Единицы измерения:***

| Единица    | Описание                   |
| ---------- | -------------------------- |
| `%`        | От родителя                |
| `vw`, `vh` | От ширины/высоты окна      |
| `em`       | От шрифта **родителя**     |
| `rem`      | От шрифта **корня (html)** |

##### CSS-анимации

`transition: background 0.3s;` — простая анимация.
`transform: rotate(45deg) scale(1.2);` — Позволяет перемещать, масштабировать, вращать.

Сложная анимация:

``` css
@keyframes move {
  0% { transform: translateX(0); }
  100% { transform: translateX(100px); }
}
.box {
  animation: move 1s infinite alternate;
}
```

- **transition** — плавное изменение свойств. Позволяет анимировать изменение свойства при наведении, фокусе, клике.
- **transform** — преобразование элемента.
- `translate(x, y)` Сдвиг
- `scale(x, y)` Масштабирование
- `rotate(deg)` Поворот
- `skew(x, y)` Наклон
- `matrix()` Комбинация всех выше
- **@keyframes** — полные анимации

``` css
@keyframes move {
  0%   { transform: translateX(0); }
  100% { transform: translateX(200px); }
}

.box {
  animation: move 2s infinite alternate;
}

%% использование %%
animation: <name> <duration> <timing> <delay> <iteration-count> <direction>;
animation: fade-in 1s ease-out forwards;
```
##### SCSS / препроцессоры

SCSS (Sassy CSS) — это надстройка над CSS, добавляющая **переменные, вложенность, миксины, функции** и импорт.

SCSS = более гибкий, структурированный и переиспользуемый CSS.  
После компиляции превращается в обычный CSS.

- **Переменные** позволяют централизованно менять цвета, отступы и т.д.

``` scss
$main-color: #3498db;
```

- **Вложенность** экономит код и делает структуру понятнее.
- **Миксины** повторно используемые фрагменты CSS.

``` scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.box {
  @include flex-center;
  height: 100px;
}
```

- **Импорты и модули** делит проект на логичные части.

``` scss
// _buttons.scss
.button { padding: 10px; }

// main.scss
@use 'buttons';
```

- **Операции и функции** можно делать вычисления прямо в стилях.

``` scss
$base: 10px;
.container {
  padding: $base * 2;
}
```

- **Условия и циклы** генерирует классы динамически.

``` scss
@for $i from 1 through 3 {
  .m-#{$i} {
    margin: #{$i * 10}px;
  }
}
```


#### JavaScript

##### Типы данных и преобразования

- **Примитивы:** `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`
- **Ссылочные:** `object`, `array`, `function`

```js
typeof 42;           // "number"
typeof "hi";         // "string"
typeof null;         // "object" (исторический баг)
typeof []            // "object"
Array.isArray([]);   // true

```

| Оператор | Поведение                            |
| -------- | ------------------------------------ |
| `==`     | Сравнивает **с приведением типов**   |
| `===`    | Строгое сравнение без преобразований |

##### Области видимости (var, let, const)

| Ключевое слово | Область видимости                                                                                                                                                                                              | Повторное объявление | Изменяемость                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------ |
| `var`          | Переменные, объявленные через `var`, **видимы внутри всей функции**, в которой они объявлены,  <br>но **не ограничиваются блоками `{}`**, как это происходит с `let` и `const`.<br><br>живёт в рамках функции, | ✅ Да                 | ✅ Да                                 |
| `let`          | живут в рамках блока `{}`.                                                                                                                                                                                     | ❌ Нет                | ✅ Да                                 |
| `const`        | живут в рамках блока `{}`.                                                                                                                                                                                     | ❌ Нет                | ❌ Нет (нельзя переопределить ссылку) |

##### Основные функции

``` js
// === Выбор элементов ===
document.getElementById('id');
document.querySelector('.class');
document.querySelectorAll('div'); // NodeList

// === Работа с классами ===
const box = document.getElementById('box');
box.classList.add('active');
box.classList.remove('hidden');
box.classList.toggle('open');
box.classList.contains('active'); // true / false

// === Манипуляции с DOM ===
const elem = document.querySelector('#elem');
elem.textContent = 'Текст';
elem.innerHTML = '<b>HTML</b>';
document.querySelector('#input').value = 'значение';

elem.insertAdjacentHTML('beforeend', '<p>Вставлено</p>');
elem.remove(); // удалить элемент

// === Атрибуты и стили ===
elem.setAttribute('title', 'подсказка');
elem.getAttribute('title');
elem.removeAttribute('title');
elem.style.color = 'red';
elem.style.display = 'none';

// === События ===
const btn = document.querySelector('#btn');
btn.addEventListener('click', () => alert('Клик!'));

document.querySelector('#form').addEventListener('submit', e => {
  e.preventDefault();
  console.log('Отправка отменена');
});

// === AJAX через Fetch ===
fetch('/api/data')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

fetch('/api/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alex' })
})
  .then(res => res.json())
  .then(console.log);

// === Таймеры ===
setTimeout(() => console.log('Через секунду'), 1000);
setInterval(() => console.log('Каждую секунду'), 1000);
```


##### Работа со строками

``` js
let str = 'Hello World';

str.length;               // 11
str.toUpperCase();        // "HELLO WORLD"
str.toLowerCase();        // "hello world"
str.includes('Hello');    // true
str.startsWith('He');     // true
str.endsWith('ld');       // true
str.indexOf('World');     // 6
str.slice(0, 5);          // "Hello"
str.replace('World', 'JS'); // "Hello JS"
'  hi  '.trim();          // "hi"
`Привет, ${name}`;        // шаблонная строка
```

##### Работа с массивами

``` js
const arr = [1, 2, 3, 4];

// === Методы изменения ===
arr.push(5);       // [1,2,3,4,5]
arr.pop();         // удаляет последний
arr.shift();       // удаляет первый
arr.unshift(0);    // добавляет в начало
arr.splice(1, 1);  // удалить элемент с индекса 1

// === Перебор ===
arr.forEach(num => console.log(num));
const doubled = arr.map(n => n * 2);        // [2,4,6,8]
const filtered = arr.filter(n => n > 2);    // [3,4]
const found = arr.find(n => n === 3);       // 3
const has = arr.includes(2);                // true
const sum = arr.reduce((acc, n) => acc + n, 0); // 10

// === Сортировка и объединение ===
arr.sort((a,b) => a - b);        // сортировка по возрастанию
[1,2].concat([3,4]);             // [1,2,3,4]
arr.join(', ');                  // "1, 2, 3, 4"
arr.reverse();                   // [4,3,2,1]
```
##### Функции: стрелочные, колбэки, замыкания

***Стрелочные функции:***

``` js
const sum = (a, b) => a + b;
```

- Не имеют собственного `this`
- Не могут быть вызваны через `new`

***Колбэки:*** Функции, передаваемые в другие функции как аргументы.

``` js
function greet(name, callback) {
  callback(`Привет, ${name}`);
}
greet("Анна", console.log); // Привет, Анна
```

***Замыкание (closure):*** Функция, которая **«помнит»** переменные из внешней области.

``` js
function makeCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```

Переменная `count` сохраняется в памяти, хотя функция `makeCounter` уже завершила выполнение.

Функция, которая запоминает переменные из внешней области даже после её завершения.  
Используется для инкапсуляции данных (например, счётчики, приватные значения).
##### Асинхронность: setTimeout, Promise, async/await

***setTimeout:***

``` js
setTimeout(() => console.log("Через 2 сек"), 2000);
```

***Promise:***

``` js
const data = new Promise((resolve, reject) => {
  setTimeout(() => resolve("OK"), 1000);
});
data.then(console.log).catch(console.error);
```

***async / await:*** Позволяет писать асинхронный код, как синхронный:

``` js
async function getData() {
  try {
    const res = await fetch("https://api.example.com/data");
    const json = await res.json();
    console.log(json);
  } catch (err) {
    console.error(err);
  }
}
```

##### Работа с DOM

***Получение элементов***

``` js
document.querySelector('.btn');
document.getElementById('header');
```

***События***

```js
document.querySelector('button')
  .addEventListener('click', () => alert('Клик!'));
```

***Работа с классами:***

``` js
el.classList.add('active');
el.classList.remove('hidden');
el.classList.toggle('open');
```

##### Fetch API и AJAX

Как сделать GET/POST запрос без библиотеки?
- Через fetch()**
- Или через `XMLHttpRequest` (старый способ)


***GET-запрос:***

``` js
fetch('https://api.example.com/data')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

***POST-запрос:***

``` js
fetch('https://api.example.com/form', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alex' })
})
  .then(res => res.json())
  .then(console.log);
```

##### event.preventDefault()?

Отменяет стандартное действие элемента. Например, предотвращает отправку формы или переход по ссылке.

``` js
form.addEventListener('submit', e => {
  e.preventDefault();
  console.log('Форма не отправлена');
});
```

##### Модули (import/export)

***Экспорт:***

``` js
// math.js
export const sum = (a, b) => a + b;
export default function mult(a, b) { return a * b; }
```

***Импорт:***

``` js
import mult, { sum } from './math.js';
```

##### Ошибки и try/catch

``` js
try {
  const x = JSON.parse('не JSON');
} catch (err) {
  console.error('Ошибка:', err.message);
} finally {
  console.log('Всегда выполняется');
}
```

##### Как работает this?

`this` указывает на **контекст вызова функции**.  

| Где вызвано              | Значение `this`                          |
| ------------------------ | ---------------------------------------- |
| В объекте `obj.method()` | Сам объект                               |
| В функции `func()`       | `undefined` (в strict mode) или `window` |
| В стрелочной функции     | Берёт `this` из внешней области          |
| В `class`                | Указывает на экземпляр класса            |

#### JQuery

Упростить работу с DOM, событиями и AJAX с помощью короткого и удобного синтаксиса.

- jQuery делает код короче и совместимее,
- но в современных проектах чаще применяют нативный JS или фреймворки (React/Vue).
- Однако в старых CRM/ERP и на Laravel с Blade-шаблонами — jQuery часто остаётся.
##### Манипуляции с DOM

``` js
$('#box').addClass('active');
$('#box').removeClass('hidden');
$('#box').toggleClass('open');

$('#text').text('Привет!');      // Изменить текст
$('#input').val('Новое значение'); // Изменить value у input
$('#content').html('<b>HTML</b>'); // Вставить HTML

$('#elem').hide();  // Скрыть
$('#elem').show();  // Показать
$('#elem').fadeOut(400); // Плавно скрыть
$('#elem').fadeIn(400);  // Плавно показать
```

##### Работа с событиями

``` js
$('#btn').click(() => alert('Клик!'));

$('#form').submit((e) => {
  e.preventDefault();
  console.log('Форма не отправлена');
});
```

##### AJAX в jQuery

GET-запрос:

``` js
$.get('https://api.example.com/data', (data) => {
  console.log(data);
});
```

POST-запрос:

``` js
$.post('https://api.example.com/send', { name: 'Alex' }, (response) => {
  console.log(response);
});
```

Расширенный запрос:

``` js
$.ajax({
  url: 'https://api.example.com/data',
  method: 'POST',
  data: { id: 1, name: 'Alex' },
  dataType: 'json', // ожидаемый формат ответа
  success: (response) => {
    console.log('Успех:', response);
  },
  error: (xhr, status, error) => {
    console.error('Ошибка:', error);
  }
});
```

##### jQuery — основные функции

```js
// === Выбор элементов ===
$('#id');               // По ID
$('.class');            // По классу
$('div');               // По тегу
$('ul li.active');      // Вложенные элементы
$(this);                // Текущий элемент в обработчике

// === Работа с классами ===
$('#box').addClass('active');
$('#box').removeClass('hidden');
$('#box').toggleClass('open');
$('#box').hasClass('active');    // true / false

// === Манипуляции с DOM ===
$('#elem').text('Текст');        // Только текст
$('#elem').html('<b>HTML</b>');  // Вставить HTML
$('#input').val('значение');     // Значение input
$('#list').append('<li>Элемент</li>');  // Вставить внутрь
$('#list').prepend('<li>В начало</li>');
$('#list').after('<p>После</p>');
$('#list').before('<p>До</p>');
$('#item').remove();             // Удалить элемент

// === Стили и атрибуты ===
$('#box').css('color', 'red');
$('#link').attr('href', 'https://google.com');
$('#link').removeAttr('target');

// === События ===
$('#btn').click(() => alert('Клик!'));
$('#form').submit(e => e.preventDefault());
$('#input').on('input', function() {
  console.log($(this).val());
});

// === AJAX ===
$.get('/api/data', data => console.log(data));

$.post('/api/send', { name: 'Alex' }, resp => console.log(resp));

$.ajax({
  url: '/api/users',
  method: 'GET',
  dataType: 'json',
  success: data => console.log(data),
  error: err => console.error(err)
});

// === Эффекты ===
$('#box').hide();
$('#box').show();
$('#box').fadeOut(400);
$('#box').fadeIn(400);
$('#menu').slideToggle(300);
```

##### Отличие jQuery от нативного JS

| Что           | jQuery                                  | Нативный JS                           |
| ------------- | --------------------------------------- | ------------------------------------- |
| Селекторы     | `$('.class')`                           | `document.querySelectorAll('.class')` |
| События       | `$('.btn').click(fn)`                   | `addEventListener('click', fn)`       |
| AJAX          | `$.ajax()` / `$.get()`                  | `fetch()` / `XMLHttpRequest`          |
| Анимации      | `.fadeIn()`, `.slideUp()`               | Нужно писать через CSS или JS         |
| Совместимость | Работает даже в старых браузерах        | Требует ES6+ или полифиллов           |
| Вес           | Требует подключение библиотеки (~90 KB) | Без доп. зависимостей                 |

##### Как повесить обработчик клика?

``` js
$('#btn').click(() => {
  alert('Кнопка нажата!');
});
```

или универсальный способ:

``` js
$('#btn').on('click', function() {
  console.log($(this).text());
});
```