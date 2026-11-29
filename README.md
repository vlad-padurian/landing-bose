# Bose: адаптивний лендінг

Фінальний проєкт лабораторної роботи №10: адаптивний лендінг за макетом Figma. Збірка: Vite, Pug, SCSS, PostCSS. Без JavaScript.

- **Варіант:** 3 (Bose), методологія BEM + `@layer`
- **Макет:** (https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88&p=f&t=tAUceb5DWq1YiU9g-0)
- **Демо:** https://vlad-padurian.github.io/landing-bose/

## Команди

- `npm install`: встановлення залежностей
- `npm run dev`: сервер розробки
- `npm run build`: збірка в `dist/`
- `npm run preview`: перегляд зібраного проєкту
- `npm run lint`: перевірка Stylelint і Prettier
- `npm run format`: форматування Prettier
- `npm run images`: генерація AVIF / WebP / JPEG з `images-src/`

## Декомпозиція на БЕМ-блоки

Однакові за виглядом елементи реалізовано одним блоком з модифікаторами. Блок не задає власних зовнішніх відступів і позиціонування, це робить батьківський блок через мікс (наприклад, `product-card recommended__item`).

- `logo`: логотип BOSE (шапка й меню)
- `header`: `header__logo`, `header__phone`, `header__phone-number`, `header__burger`
- `menu`: оверлей меню. `menu__close`, `menu__list`, `menu__link`, `menu__phone`, `menu__call`
- `hero`: `hero__picture`, `hero__image`, `hero__icon` (звукова хвиля), `hero__title`
- `section-title`: заголовок секції, модифікатор `section-title--left`
- `recommended`: секція «Recommended». `recommended__list`, `recommended__item`
- `product-card`: `product-card__picture`, `product-card__image`, `product-card__name`, `product-card__category`, `product-card__price`
- `categories`: секція «Browse Bose products by category». `categories__list`, `categories__item`, `categories__more`
- `category`: `category__images`, `category__picture`, `category__name`, модифікатори `category__picture--wide` і `category__picture--narrow` (асиметрична галерея)
- `button`: кнопка зі станами default, hover, pressed («View all», «Send»)
- `benefits`: секція «Why buy direct from Bose». `benefits__list`, `benefits__item`, `benefits__text`
- `contact`: секція «Contact us». `contact__form`, `contact__info`
- `field`: поле вводу, модифікатор `field--textarea`, елементи `field__label`, `field__control`
- `contact-info`: `contact-info__item`, `contact-info__label`, `contact-info__value`
- `banner`: нижній банер на всю ширину. `banner__picture`, `banner__image`
- `grid`: модульна сітка (2 / 6 / 12 колонок), модифікатор `grid--debug`
