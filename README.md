# Смажена кава (WEBDESIGN)

Багатосторінковий адаптивний вебдодаток крафтової кавової ростерії у Львові, розроблений у межах курсу «Технології веб-розробки та дизайну».

- **Живий сайт (Production):** https://webdesign-blond.vercel.app
- **Репозиторій GitHub:** https://github.com/ruslanmyshovskiy15-lgtm/WEBDESIGN

## Основні функції
- **8 логічних сторінок:** головна (`index.html`), каталог сортів (`catalog.html`), конструктор кавового міксу (`builder.html`), динамічна сторінка товару (`product.html`), кошик та оформлення замовлення (`cart.html`), сторінка про ростерію (`about.html`), освітній гід по каві (`guide.html`) та контакти (`contacts.html`).
- **Інтерактивний конструктор міксу:** вибір сортів зерна, пропорцій, ступеня обсмаження та виду помелу.
- **Планувальник запасу кави (`#coffee-planner`):** розрахунок необхідної ваги зерна, кількості упаковок по 250 г і вартості зі знижкою 10% із повним захистом від некоректного вводу (Edge Cases).
- **Кошик та обробка заявок:** збереження товарів у `localStorage` та автоматичне надсилання замовлень, підписок і повідомлень на пошту адміністратора через Web3Forms API.
- **Персоналізація та адаптивність:** підтримка світлої та темної тем оформлення, адаптивна сітка (`320 px — 1440 px+`) і плаваюча кнопка швидкого повернення нагору (`#scroll-to-top`).

## Стек технологій та бібліотеки
- **Фронтенд:** HTML5, Tailwind CSS (CDN), модульний CSS3 (`style.css`, `dark-theme.css`, `reveal.css`), Vanilla JavaScript (ES6+, IIFE).
- **Бібліотеки та сервіси:** Swiper.js (слайдер відгуків), Fancybox (галерея), Typed.js, Font Awesome, Google Fonts (*Cormorant Garamond*), Web3Forms API, Google Maps.
- **Деплой та CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) + Vercel.

## Запуск проєкту локально
1. Клонувати репозиторій: `git clone https://github.com/ruslanmyshovskiy15-lgtm/WEBDESIGN.git`
2. Відкрити папку проєкту у Visual Studio Code.
3. Запустити `index.html` через розширення **Live Server** (або відкрити напряму у браузері).# WEBDESIGN
Project for an academic discipline
