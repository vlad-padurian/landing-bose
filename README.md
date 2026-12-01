# Bose: адаптивний лендінг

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

## Ресурси

- **Шрифт:** Inter (Regular 400, Bold 700, ExtraBold 800 і ExtraBold курсив), підключений з Google Fonts із `font-display: swap` і `preconnect`.
- **Іконки та логотип:** SVG, експортовані з Figma й оптимізовані в SVGOMG. Лежать у спрайті `src/includes/sprite.pug`, підключаються міксином `+icon()` через `<use>`. Колір задається `currentColor`. Бургер це інлайн-SVG із трьома лініями: стан hover отримується стилями (зміна довжини ліній), окремого файлу немає.
- **Фотографії:** оригінали з макета лежать в `images-src/`. Команда `npm run images` створює з кожного AVIF, WebP і JPEG у двох ширинах (оригінал і його половина, тобто 1x і 2x) у `src/assets/images/`. Підключаються міксином `+picture()` із `srcset`, `sizes`, `width`, `height`.

## Декомпозиція на БЕМ-блоки

Однакові за виглядом елементи реалізовано одним блоком з модифікаторами. Блок не задає власних зовнішніх відступів і позиціонування, це робить батьківський блок через мікс (наприклад, `product-card recommended__item`).

- `logo`: логотип BOSE (шапка й меню)
- `header`: `header__logo`, `header__phone`, `header__phone-number`, `header__burger`
- `burger`: іконка бургера, `burger__line`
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

## Архітектура стилів

Методологія: **BEM + `@layer`**. Один БЕМ-блок це один SCSS-partial. Порядок каскаду визначається шарами, а не специфічністю селекторів.

### Структура

```text
src/styles/
├── abstracts/     # змінні, функції, міксини (CSS не генерують)
├── reset/         # → @layer reset: скидання стилів браузера
├── base/          # → @layer base: токени :root, body, :focus-visible
├── layout/        # → @layer layout: модульна сітка .grid
├── components/    # → @layer components: БЕМ-блоки
├── utilities/     # → @layer utilities: допоміжні класи
└── main.scss
```

### Іменування

Класи за BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Префіксів немає. Правильність імен перевіряє Stylelint (`selector-class-pattern`).

### Порядок каскаду

Порядок шарів оголошується один раз на початку `main.scss`: `@layer reset, base, layout, components, utilities;`. Partial-и підключаються через `meta.load-css()` у тому ж порядку, кожен обгортає свої правила у відповідний шар, стилів поза шарами немає. Пізніший шар сильніший за попередній незалежно від специфічності: правило з `utilities` перемагає правило з `components` навіть за меншої специфічності. Тому `!important` не потрібен.

### Правила

- Жодних `id` у селекторах, жодних селекторів за тегами всередині блоків (`.card h3`), вкладеність не більше 3, без `!important`. Тегові селектори дозволені лише в шарах `reset` і `base`. Це перевіряє Stylelint (`selector-max-id`, `selector-max-type`, `max-nesting-depth`, `declaration-no-important`).
- Блок не задає власних зовнішніх відступів і позиціонування: це робить батьківський блок через мікс (`class="product-card recommended__item"`).
- Дизайн-токени це SCSS-змінні в `abstracts/_variables.scss`, на сторінку вони виходять CSS custom properties в `:root`. Брейкпоінти (744 і 1260 px) використовуються лише через міксин `mq()`, mobile first.

### Підтримка `@layer`

`.browserslistrc`: останні 2 версії Chrome, Firefox, Edge, Safari та iOS Safari. Перевірка `npx browserslist` дає Chrome 157-158, Edge 156-157, Firefox 159-160, Safari та iOS Safari 26.6-27.2. Каскадні шари підтримуються з Chrome та Edge 99, Firefox 97, Safari та iOS 15.4 ([Can I use](https://caniuse.com/css-cascade-layers)), тож усі цільові браузери підтримують `@layer` без запасних варіантів.

## Модульна сітка

Сітка макета реалізована як окремий перевикористовуваний блок `.grid` у шарі `layout` на CSS Grid (`src/styles/layout/_grid.scss`).

| Ширина фрейму | Колонки | Ширина колонки | Gutter | Margin (поля) |
| ------------- | ------- | -------------- | ------ | ------------- |
| 320           | 2       | 130px          | 20px   | 20px          |
| 744           | 6       | 80px           | 24px   | 72px          |
| 1260 (max)    | 12      | 63px           | 24px   | 120px         |

Контент на 1260 має ширину 1020px, на більших екранах сітка центрується.

### Реалізація

- Параметри сітки це токени: SCSS-map `$grid` в `abstracts/_variables.scss`, на сторінку виходять CSS custom properties `--grid-columns`, `--grid-gutter`, `--grid-margin` в `:root`. Змінюються вони лише через міксин `mq()` (mobile first, брейкпоінти 744 і 1260).
- Колонки `repeat(var(--grid-columns), minmax(0, 1fr))`: ширина колонки не фіксована, тож між макетними ширинами верстка «тягнеться», а на 320, 744 і 1260 колонки рівно 130, 80 і 63px.
- Елементи сторінки розміщуються по колонках (`grid-column: span N`, `3 / 11` тощо), а не довільними ширинами в пікселях.
- Повноширинні елементи (hero, нижній банер) не входять у `.grid` і займають усю ширину viewport.
- Режим налагодження: модифікатор `.grid--debug` підсвічує колонки через `repeating-linear-gradient` для звірки з макетом.

## Pixel perfect

Накладання сайту на макет Figma (прозорість 50%), допуск ≤ 5 px.

| 320                                                    | 744                                                    | 1260                                                     |
| ------------------------------------------------------ | ------------------------------------------------------ | -------------------------------------------------------- |
| ![320](docs/screenshots/pixel-perfect/overlay-320.png) | ![744](docs/screenshots/pixel-perfect/overlay-744.png) | ![1260](docs/screenshots/pixel-perfect/overlay-1260.png) |

Максимальне відхилення блоків від макета: 3 px.

## Quality

Перевірка опублікованої сторінки https://vlad-padurian.github.io/landing-bose/

### W3C Validator

![W3C: 0 errors](docs/screenshots/quality/w3c.png)

### PageSpeed Insights

| Mobile                                                             | Desktop                                                              |
| ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| ![PageSpeed Mobile](docs/screenshots/quality/pagespeed-mobile.png) | ![PageSpeed Desktop](docs/screenshots/quality/pagespeed-desktop.png) |

| Показник       | Mobile | Desktop |
| -------------- | ------ | ------- |
| Performance    | 96     | 100     |
| Accessibility  | 96     | 96      |
| Best Practices | 100    | 100     |
| SEO            | 100    | 100     |
