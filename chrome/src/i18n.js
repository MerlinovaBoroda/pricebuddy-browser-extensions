// Texts of the extension in the chosen language.
//
// The English text is the key, so the code stays readable and a text without a
// translation shows in English. `{name}` marks a value. Loaded as a classic script by
// the panel and the options page, imported by the background script, and required by
// the tests, so it has no dependencies.

(function (root) {
  const LANGUAGE_KEY = 'pricebuddy.language';
  const DEFAULT_LANGUAGE = 'uk';

  // A list holds the forms for one, few and many: "1 магазин, 2 магазини, 5 магазинів".
  const UK = {
    // Panel: header, tabs, set-up
    'Track': 'Відстежити',
    'Insights': 'Аналітика',
    'Tune': 'Налаштувати',
    'Toggle theme': 'Змінити тему',
    'Close': 'Закрити',
    'Connect this extension to your PriceBuddy instance to get started.': 'Щоб почати, підключіть розширення до свого сервера PriceBuddy.',
    'Open settings': 'Відкрити налаштування',
    'IMG': 'ФОТО',

    // Track
    'Reading this page…': 'Читаємо сторінку…',
    'Still reading this page — PriceBuddy is scraping it live…': 'Ще читаємо сторінку: PriceBuddy завантажує її просто зараз…',
    'No price found': 'Ціну не знайдено',
    'tune selectors to detect a price': 'налаштуйте селектори, щоб знайти ціну',
    'the server explains why below': 'причина вказана нижче',
    'detected on this page': 'знайдено на цій сторінці',
    'last checked · reading the live price…': 'остання перевірка · читаємо поточну ціну…',
    "last checked · couldn't read it live": 'остання перевірка · поточну ціну прочитати не вдалося',
    'reading this page…': 'читаємо сторінку…',
    'store found': 'магазин знайдено',
    'new store': 'новий магазин',
    'store unknown': 'магазин невідомий',
    '{n} store found': ['{n} магазин', '{n} магазини', '{n} магазинів'],
    'Track this product': 'Відстежувати товар',
    'Track again as a new product': 'Додати ще раз як новий товар',
    'Add to existing product': 'Додати до наявного товару',
    'View insights →': 'Переглянути аналітику →',
    'Add another store': 'Додати магазин',
    'Scrape settings': 'Зчитування',
    'This page is already tracked in PriceBuddy.': 'Ця сторінка вже відстежується в PriceBuddy.',
    'Adding to PriceBuddy…': 'Додаємо до PriceBuddy…',
    'Tracking "{title}" (product #{id}).': 'Відстежуємо «{title}» (товар №{id}).',
    'Adding this page to "{title}"…': 'Додаємо сторінку до «{title}»…',
    'Added this page to "{title}" (product #{id}).': 'Сторінку додано до «{title}» (товар №{id}).',
    'Token lacks product access. Create an "all access" token to track products.': 'Ключ не має доступу до товарів. Створіть ключ із повним доступом.',
    'Error: {error}': 'Помилка: {error}',

    // Picker of an existing product
    'More ways to track': 'Інші способи додати',
    'Search your products…': 'Пошук серед ваших товарів…',
    'Search your products': 'Пошук серед ваших товарів',
    'Add this page to an existing product': 'Додати сторінку до наявного товару',
    '+ Add to existing product': '+ Додати до товару',
    'Cancel': 'Скасувати',
    'Adding…': 'Додаємо…',
    'No products match.': 'Нічого не знайдено.',
    'Couldn’t load your products.': 'Не вдалося завантажити ваші товари.',
    'Loading your products…': 'Завантажуємо ваші товари…',
    'Product #{id}': 'Товар №{id}',
    'Showing your {n} most recently updated products. Update PriceBuddy to search them all.': 'Показано останні оновлені товари ({n}). Оновіть PriceBuddy, щоб шукати серед усіх.',

    // Insights
    'Loading insights…': 'Завантажуємо аналітику…',
    'Page changed — reloading for this product…': 'Сторінка змінилася — оновлюємо дані…',
    "Couldn't render this tab: {error}": 'Не вдалося показати цю вкладку: {error}',
    'Searched the first {n} tracked products without finding this page.': 'Перевірено перші {n} товарів, цієї сторінки серед них немає.',
    'Too many products to search': 'Забагато товарів для пошуку',
    '{error} It may still be tracked — check in PriceBuddy before tracking it again.': '{error} Можливо, вона вже відстежується. Перевірте це в PriceBuddy, перш ніж додавати ще раз.',
    'Token lacks product access. Use an "all access" token to see insights.': 'Ключ не має доступу до товарів. Для аналітики потрібен ключ із повним доступом.',
    "Couldn't load insights: {error}": 'Не вдалося завантажити аналітику: {error}',
    'Insights unavailable': 'Аналітика недоступна',
    'Not tracked yet': 'Ще не відстежується',
    "This page isn't tracked in PriceBuddy. Track it to unlock price history and store comparison.": 'Цієї сторінки немає в PriceBuddy. Додайте її, щоб бачити історію цін і порівнювати магазини.',
    'Go to Track': 'Додати товар',
    '{n} store': ['{n} магазин', '{n} магазини', '{n} магазинів'],
    'tracked today': 'додано сьогодні',
    'tracked {n} day': ['відстежується {n} день', 'відстежується {n} дні', 'відстежується {n} днів'],
    'tracked {n} mo': 'відстежується {n} міс.',
    'tracked {n} yr': 'відстежується {n} р.',
    'Based on limited price history so far.': 'Історія цін поки що коротка.',
    "YOU'RE HERE": 'ВИ ТУТ',
    'current price': 'поточна ціна',
    'Min': 'Мін.',
    'Avg': 'Сер.',
    'Max': 'Макс.',
    'All min': 'Усі: мін.',
    'All avg': 'Усі: сер.',
    'All max': 'Усі: макс.',
    'BEST': 'НАЙКРАЩА',
    'HERE': 'ТУТ',
    'Open in PriceBuddy →': 'Відкрити в PriceBuddy →',

    // Verdict. The first group comes from the server, in English.
    'Great time to buy': 'Чудовий час для покупки',
    'Good price': 'Гарна ціна',
    'About average': 'Приблизно середня ціна',
    'A bit pricey': 'Трохи задорого',
    "Wait — it's expensive right now": 'Зачекайте — зараз дорого',
    'Not enough data yet': 'Поки що замало даних',
    'Decent price': 'Непогана ціна',
    'All-time low — great time to buy': 'Найнижча ціна за весь час — чудовий час для покупки',
    '{verdict}{joiner}cheaper than {n}% of the year': '{verdict}{joiner}дешевше, ніж {n}% року',
    'Cheaper than {n}% of the year': 'Дешевше, ніж {n}% року',
    'Cheaper at {store}': 'Дешевше в {store}',
    "{verdict} on {here}, but you'll save {saving} buying from {best}.": '{here}: {verdict}. Але в {best} ви заощадите {saving}.',
    'Open {store} · {price}': 'Відкрити {store} · {price}',
    'All-time low — buy now': 'Найнижча ціна за весь час — купуйте',
    'Good time to buy here': 'Гарний час купити тут',
    'Cheapest here, but not a low price': 'Тут найдешевше, але ціна не низька',
    '{store} has the best price right now — cheaper than {n}% of the year.': '{store}: зараз найкраща ціна, дешевше, ніж {n}% року.',
    '{store} has the best price right now.': '{store}: зараз найкраща ціна.',
    '{store} is your cheapest store for this, but the price beats only {n}% of the year.': '{store}: тут найдешевше, але ціна нижча лише за {n}% року.',
    '{store} is your cheapest store for this, but the price is high right now.': '{store}: тут найдешевше, але зараз ціна висока.',

    // Tune
    'Title': 'Назва',
    'Price': 'Ціна',
    'Image': 'Фото',
    'Checking store…': 'Перевіряємо магазин…',
    'Scrape strategy': 'Правила зчитування',
    'Store name': 'Назва магазину',
    'Fetched with': 'Спосіб завантаження',
    'Browser': 'Браузер',
    'Faster. Works when the price is in the page source.': 'Швидше. Працює, якщо ціна є в коді сторінки.',
    'Slower, but reads pages that render with JavaScript.': 'Повільніше, але читає сторінки, які потребують JavaScript.',
    'Set in PriceBuddy for this store.': 'Вибрано для цього магазину в PriceBuddy.',
    'Fetch method changed — run “Test all” to check it.': 'Спосіб завантаження змінено. Натисніть «Перевірити все».',
    'Auto-detect': 'Автоматично',
    'Manual override': 'Вручну',
    "Store lookup failed — saving is blocked so it can't overwrite a working config": 'Не вдалося знайти магазин. Збереження вимкнено, щоб не зіпсувати робочі налаштування',
    'Test all': 'Перевірити все',
    'Update {name}': 'Оновити {name}',
    'Save to {name}': 'Зберегти в {name}',
    'not found': 'не знайдено',
    'high confidence': 'надійно',
    'medium': 'середньо',
    '{n} of {total} fields detected automatically': 'Автоматично знайдено полів: {n} з {total}',
    'Edit': 'Змінити',
    '✦ Try AI detection': '✦ Спробувати ШІ',
    'Ask your PriceBuddy instance to work out the selectors. Slower, and may still find nothing.': 'Ваш PriceBuddy підбере селектори за допомогою ШІ. Це повільніше і може не спрацювати.',
    'Asking PriceBuddy to work out the selectors… this can take a while.': 'PriceBuddy підбирає селектори… це може тривати довго.',
    'Still working — the AI is reading the page…': 'Ще працюємо: ШІ читає сторінку…',
    'AI detection filled in {n} of {total} fields. Review, then save.': 'ШІ заповнив поля: {n} з {total}. Перевірте і збережіть.',
    'AI detection produced nothing usable.': 'ШІ не знайшов нічого корисного.',
    'AI detection ran out of time on the server. The fields below are from the plain scrape — try again, or set the selectors by hand.': 'ШІ не встиг завершити роботу. Нижче результат звичайного зчитування. Спробуйте ще раз або задайте селектори вручну.',
    'AI detection failed on the server. The fields below are from the plain scrape.': 'Помилка ШІ на сервері. Нижче результат звичайного зчитування.',
    'AI detection is turned off on your PriceBuddy instance.': 'ШІ вимкнено у вашому PriceBuddy.',
    'PriceBuddy already found everything without the AI.': 'PriceBuddy вже знайшов усе без ШІ.',
    '◎ Pick on page': '◎ Вибрати на сторінці',
    'JSON path': 'Шлях JSON',
    'no value needed': 'значення не потрібне',
    'selector or pattern': 'селектор або шаблон',
    'not tested': 'не перевірено',
    'Run “Test all” to preview': 'Натисніть «Перевірити все»',
    'matched': 'знайдено',
    'no match': 'не знайдено',
    'refine your selector': 'уточніть селектор',
    'Click the {field} element on the page… (Esc to cancel)': 'Натисніть на сторінці елемент «{field}»… (Esc — скасувати)',
    'Pick cancelled.': 'Вибір скасовано.',
    'Picked {field}: {value}': 'Вибрано «{field}»: {value}',
    'Testing selectors against the live page…': 'Перевіряємо селектори на сторінці…',
    'Still testing — PriceBuddy is scraping the page live…': 'Ще перевіряємо: PriceBuddy завантажує сторінку…',
    '{n} of {total} fields resolved.': 'Знайдено полів: {n} з {total}.',
    'Retry lookup': 'Спробувати ще раз',
    'Store config loaded — safe to save now.': 'Налаштування магазину завантажено. Тепер можна зберігати.',
    'Still no answer from PriceBuddy. Check your connection and token in settings.': 'PriceBuddy досі не відповідає. Перевірте зʼєднання та ключ у налаштуваннях.',
    "Can't save yet — PriceBuddy didn't return the existing store for this domain, so saving now could overwrite a working scrape strategy. Press “Retry lookup”.": 'Поки що не можна зберегти: PriceBuddy не повернув магазин для цього домену, тож можна зіпсувати робочі правила. Натисніть «Спробувати ще раз».',
    'Updating store…': 'Оновлюємо магазин…',
    'Token lacks store access. Create an "all access" token to manage stores.': 'Ключ не має доступу до магазинів. Створіть ключ із повним доступом.',
    'Updated {name}.': 'Оновлено: {name}.',
    'store #{id}': 'магазин №{id}',
    "PriceBuddy already has a store for this domain (#{id}), but its API won't return it to this token, so it can't be updated from here. Edit it in PriceBuddy instead — adding another store would be ignored.": 'PriceBuddy вже має магазин для цього домену (№{id}), але не дає його цьому ключу. Змініть магазин у PriceBuddy: ще один магазин не працюватиме.',
    'Adding store…': 'Додаємо магазин…',
    'Store added (#{id}).': 'Магазин додано (№{id}).',
    'Store added.': 'Магазин додано.',

    // Background script
    'PriceBuddy Companion needs permission to reach your instance. Open the extension options and press Save to grant it.': 'Розширенню потрібен дозвіл на доступ до вашого сервера. Відкрийте налаштування розширення і натисніть «Зберегти».',
    'PriceBuddy Companion can’t run on this page': 'PriceBuddy Companion не працює на цій сторінці',
    'PriceBuddy is not configured. Open the extension options to set an API URL and token.': 'PriceBuddy не налаштовано. Вкажіть адресу і ключ у налаштуваннях розширення.',
    "PriceBuddy didn't respond within {n}s. It may still be working — try again in a moment.": 'PriceBuddy не відповів за {n} с. Можливо, він ще працює. Спробуйте трохи згодом.',
    'Could not reach {url}. Check the URL and that the instance is online. ({error})': 'Не вдалося зʼєднатися з {url}. Перевірте адресу і чи працює сервер. ({error})',

    // Options page
    'PriceBuddy Companion — Settings': 'PriceBuddy Companion — налаштування',
    'Companion — settings': 'Companion — налаштування',
    'Connect to your PriceBuddy instance.': 'Підключіть розширення до свого сервера PriceBuddy.',
    'Language': 'Мова',
    'PriceBuddy address': 'Адреса PriceBuddy',
    'The address you open PriceBuddy with, without /api at the end. Firefox asks for permission to reach this address when you save.': 'Адреса, за якою ви відкриваєте PriceBuddy, без /api в кінці. Під час збереження Firefox попросить дозвіл на доступ до неї.',
    'API key': 'Ключ API',
    'Create it in PriceBuddy: user menu, then API keys. Give it full access. The key stays in this browser and goes only to your server.': 'Створіть його в PriceBuddy: меню користувача, «Ключі API», повний доступ. Ключ залишається в цьому браузері і надсилається лише на ваш сервер.',
    'Save': 'Зберегти',
    'Test connection': 'Перевірити зʼєднання',
    'Enter a full URL, e.g. https://price-buddy.example.com': 'Введіть повну адресу, наприклад https://price-buddy.example.com',
    'The API URL must start with http:// or https://': 'Адреса має починатися з http:// або https://',
    'Drop the trailing /api — enter just the base URL of your instance.': 'Приберіть /api в кінці, залиште лише адресу сервера.',
    'Both an API URL and a token are required.': 'Потрібні і адреса, і ключ.',
    "Access to {url} was declined. The extension can't reach your instance without it — press Save to try again.": 'Доступ до {url} відхилено. Без нього розширення не працює. Натисніть «Зберегти», щоб спробувати ще раз.',
    'Saved.': 'Збережено.',
    'Testing…': 'Перевіряємо…',
    'Connected as {name} ({email}).': 'Підключено: {name} ({email}).',
    'Failed: {error}': 'Не вдалося: {error}',
  };

  // English until a caller asks for another language.
  let language = 'en';

  function setLanguage(value) {
    language = value === 'en' ? 'en' : 'uk';
    return language;
  }

  function fill(text, values) {
    return text.replace(/\{(\w+)\}/g, (mark, name) => (
      values && values[name] !== undefined && values[name] !== null ? String(values[name]) : mark
    ));
  }

  function t(text, values) {
    const found = language === 'uk' && Object.hasOwn(UK, text) ? UK[text] : text;
    return fill(Array.isArray(found) ? found[2] : found, values);
  }

  // `one` is the key. English adds its own plural, Ukrainian has three forms.
  function plural(n, one, many, values) {
    const all = { n, ...values };
    const forms = language === 'uk' && Object.hasOwn(UK, one) ? UK[one] : null;
    if (!forms) {
      return fill(Number(n) === 1 ? one : many, all);
    }
    if (!Array.isArray(forms)) {
      return fill(forms, all);
    }
    const form = { one: 0, few: 1 }[new Intl.PluralRules('uk').select(Number(n))];
    return fill(forms[form === undefined ? 2 : form], all);
  }

  async function loadLanguage() {
    const stored = await chrome.storage.local.get(LANGUAGE_KEY);
    return setLanguage(stored[LANGUAGE_KEY] || DEFAULT_LANGUAGE);
  }

  const api = { t, plural, setLanguage, loadLanguage, LANGUAGE_KEY, DEFAULT_LANGUAGE, UK };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PBI18n = api;
  }
})(typeof self !== 'undefined' ? self : this);
