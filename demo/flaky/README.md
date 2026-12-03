# Какой трейс остаётся после ретрая Playwright

[English version](README.en.md)

Для разбора первого падения пригодится `retain-on-failure`. Режим `on-first-retry` записывает первый ретрай, поэтому в этой демонстрации в его трейсе видна только успешная попытка.

В демотесте статус страницы намеренно остаётся `Pending` на первом запуске и меняется на `Published` на повторном. Оба прогона выполнены локально в чистом клоне Conduit. Сводку сформировал скрипт `scripts/ci-summary.mjs`, который использует GitHub Actions в проекте.

| Режим               | Трейс в архиве              | Что видно                                        |
| ------------------- | --------------------------- | ------------------------------------------------ |
| `retain-on-failure` | `evidence/retain/trace.zip` | Первая попытка, `Pending` и ошибка `toHaveText`. |
| `on-first-retry`    | `evidence/retry/trace.zip`  | Первый ретрай, `Published` и успешная проверка.  |

Сводка CI в `evidence/job-summary.md` показывает по одному `flaky` в каждом прогоне. Это один тест, запущенный в двух режимах. Предупреждение под таблицей складывает оба результата, поэтому там написано «2 flaky». В колонку `Passed` попадают только тесты, прошедшие с первой попытки.

## Как посмотреть отчёты

Скачайте [архив с отчётами и трейсами](https://github.com/IvanKir4anov/conduit-e2e-tests/releases/tag/flaky-demo-v1) и распакуйте его. Выполните команды из его корня. Playwright запустит локальный сервер отчёта, где можно раскрыть попытки и открыть вложенный трейс. Остановите первый сервер перед запуском второго.

```bash
npx playwright show-report evidence/retain/html
npx playwright show-report evidence/retry/html
```

Отдельный трейс открывается командой `npx playwright show-trace evidence/retain/trace.zip`.

## Как повторить

Скопируйте каталог `demo/flaky` в корень клона Conduit и запустите команды из корня репозитория.

```bash
npm ci
npx playwright install chromium
bash demo/flaky/run.sh
```

Скрипт передаёт `CI=1`, поэтому демо берёт настройки ретраев из конфига Conduit. Скрипт также задаёт `STRICT=0`, чтобы статус `flaky` попал в сводку, а прогон завершился с кодом `0`. HTML, JSON, трейсы и сводка собираются под `evidence/flaky` в корне клона. Например, первый отчёт открывается командой `npx playwright show-report evidence/flaky/retain/html`.
