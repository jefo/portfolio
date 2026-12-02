---
title: Booking SDK
summary: "SDK записи на услуги: доступность, бронирование, отмена. 41 тест и защита от двойной записи в Postgres."
category: domain
kind: "SDK · домен"
year: 2026
order: 6
status: "0.3.0 · 41 тест"
stack: ["TypeScript", "Bun", "Zod", "SotaJS", "PostgreSQL"]
tests: "41 тест"
repo: "https://github.com/jefo/booking-domain"
caseUrl: "https://jefo.github.io/booking-domain/"
caseLabel: "документация"
cover: "shots/booking-domain.svg"
coverType: wide
accent: green
---

SDK для записи на услуги: `availability → book → cancel` и ничего лишнего.
Домен считает доступность, книга записей атомарно размещает запись, а
двойное бронирование закрывает `EXCLUDE USING gist` в Postgres.

Внутри — агрегат `Appointment`, порты на SotaJS, идемпотентность по
`requestId`, корректные часовые пояса и DST. 41 тест, включая гонку
между процессами и property-тест домен ↔ БД.
