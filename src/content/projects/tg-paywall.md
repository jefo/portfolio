---
title: TG Paywall
summary: "Платная подписка: домен, платежи, доступ по join request, отзыв по сроку; 5 адаптеров + Stars."
category: product
kind: Fullstack-продукт
year: 2026
order: 1
status: "open source · 4 доменных теста"
stack: ["TypeScript", "Bun", "grammY", "SQLite / Postgres"]
tests: "4 теста"
repo: "https://github.com/jefo/sotajs/tree/main/examples/tg-paywall"
caseUrl: "/cases/tg-paywall/"
cover: "shots/tg-paywall/02-plans.jpg"
accent: signal
oss: true
---

## Задача

Закрытый канал, платная подписка и ручная работа: проверить оплату,
добавить человека, не забыть удалить его через месяц.

## Что внутри

Полный жизненный цикл: план → подписка → оплата → доступ по заявке →
истечение срока → отзыв доступа. Платёжные провайдеры спрятаны за портами,
поэтому смена ЮKassa на Stripe не трогает домен. Тексты сообщений
редактируются из бота: шаблоны с `{{expiresAt}}` и HTML-разметкой.

## Границы

Демо-платежи и mock-провайдер по умолчанию; боевые ключи и вебхуки
подключаются адаптерами. Четыре доменных теста, без production-метрик
и без обещаний конверсии.
