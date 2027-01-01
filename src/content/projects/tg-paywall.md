---
title: TG Paywall
summary: "Платёж — это ещё не доступ: подписки, права и Transactional Outbox для Telegram."
category: product
kind: Product & Backend Engineering
year: 2026
order: 1
status: "open source · SQLite + PostgreSQL · Outbox"
effort: "30 тестов · 163 assertions"
stack: ["TypeScript", "Bun", "grammY", "SQLite", "PostgreSQL", "SotaJS"]
tests: "30 тестов (SQLite + PG 16)"
repo: "https://github.com/jefo/tg-paywall"
caseUrl: "/cases/tg-paywall/"
cover: "shots/tg-paywall/02-plans.jpg"
accent: signal
oss: true
---

## Задача

Согласовать три независимые системы — платёжного провайдера, бизнес-права доступа (`Membership`) и фактическое членство в Telegram — с учётом повторных вебхуков, пересекающихся подписок и отказов внешнего API.

## Что внутри

Чистые `@sotajs/core` Feature/Port контракты, разделение `PaymentOrder` / `PaymentTransaction` / `Membership` / `DeliveryJob` (Transactional Outbox с lease, fencing token, `429 retry_after` и статусом `unknown`), единый `storage-contract.test.ts` для SQLite и PostgreSQL 16 (`FOR UPDATE SKIP LOCKED`, `pg_advisory_xact_lock`) и CLI оператора (`inspect / jobs / replay / resolve`).

## Границы

Telegram Stars (`XTR`) для цифрового доступа внутри Telegram и fail-closed hosted checkout адаптеры (Stripe, ЮKassa, Robokassa, Prodamus, Mock). Без самописного TMA checkout, рекуррентов и фейковых production-метрик в v1.
