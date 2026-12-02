export const site = {
  name: "Евгений Кайзин",
  shortName: "Е. Кайзин",
  handle: "jefo",
  role: "Fullstack-разработчик",
  email: "jefo.work@gmail.com",
  github: "https://github.com/jefo",
  telegram: "",
  location: "Remote",
  availability: "Открыт к проектам",
  year: 2026,
  description:
    "Портфолио Евгения Кайзина: fullstack-разработка — от требований и архитектуры до релиза. Node.js, TypeScript, React, PostgreSQL.",
};

export const contents = [
  { label: "Кто я", href: "#about" },
  { label: "Ownership", href: "#ownership" },
  { label: "Услуги", href: "#services" },
  { label: "Проекты", href: "#projects" },
  { label: "Как работаю", href: "#process" },
  { label: "Контакт", href: "#contact" },
];

export const services = [
  {
    title: "Fullstack-разработка",
    text: "Продукт под ключ: требования, архитектура, backend, frontend, тесты, релиз. Веду задачу от постановки до продакшена.",
    tags: ["Node.js", "TypeScript", "React"],
  },
  {
    title: "Backend и API",
    text: "Сервисы, домен, контракты API, очереди, PostgreSQL и Redis. Проектирую под рост и поддержку, а не под демо.",
    tags: ["NestJS", "PostgreSQL", "Redis"],
  },
  {
    title: "Frontend и Design System",
    text: "Интерфейсы по макетам, состояние, ошибки, доступность. UI-кит и Storybook, чтобы новые экраны не собирались заново.",
    tags: ["React", "Storybook", "Design System"],
  },
  {
    title: "Боты и интеграции",
    text: "Telegram-боты и Mini Apps как продуктовый интерфейс: сценарии, оплата, доступ, админка. Плюс интеграции с внешними API.",
    tags: ["Bot API", "Mini Apps", "Payments"],
  },
];

export const process = [
  {
    title: "Требования",
    text: "Задача, пользователи, ограничения. Что должно измениться после релиза.",
  },
  {
    title: "Архитектура",
    text: "Границы сервисов, контракты API, модель данных. Проверяем решения до кода.",
  },
  {
    title: "Разработка",
    text: "Backend, frontend, тесты, CI/CD. Показываю результат по этапам, а не в конце.",
  },
  {
    title: "Релиз и обратная связь",
    text: "Деплой, демо, сбор фидбека, следующая итерация.",
  },
];

export const facts = [
  { label: "Проекты", value: "7" },
  { label: "Тесты", value: "386" },
  { label: "Стек", value: "TypeScript / Node.js" },
  { label: "Формат", value: "Remote" },
];

export const ownership = [
  {
    num: "01",
    title: "Требования",
    text: "Собираю требования, формулирую ТЗ, делаю демо и собираю обратную связь.",
    proof: "Power Tech — от заказчика до релиза",
  },
  {
    num: "02",
    title: "Архитектура",
    text: "Домен, API, микросервисы, frontend, тесты. Решения, которые переживают рост.",
    proof: "Next Millennium — архитектура переиспользована в 5 проектах",
  },
  {
    num: "03",
    title: "Релиз",
    text: "Держу сроки и не переношу фичи.",
    proof: "Два релиза в неделю, два года без переносов",
  },
  {
    num: "04",
    title: "Поддержка",
    text: "Код передаётся junior-разработчикам, стоимость поддержки не растёт.",
    proof: "386 теста, Design System, шаблон проектов",
  },
];
