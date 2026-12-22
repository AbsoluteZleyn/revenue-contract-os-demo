# Revenue Contract OS · Quote follow-up

[**Открыть демо в браузере ↗**](https://absolutezleyn.github.io/revenue-contract-os-demo/)　·　[Скачать ZIP](https://github.com/AbsoluteZleyn/revenue-contract-os-demo/archive/refs/heads/main.zip)

A free, browser-only demo for custom kitchen studios. Review unanswered estimates, see why some clients should be skipped and export a manager's task list. No account or API keys required.

## Сметы без ответа

Менеджер рассчитал кухню. Через неделю он открывает очередь и видит, по каким сметам ещё стоит задать вопрос. Руководитель может проверить каждое исключение.

1. Выберите 7 дней. Из 10 вымышленных смет останутся четыре на 1 020 000 ₽. Это стоимость предложений, а не полученная выручка.
2. Откройте «Пропущены». Проверьте, почему нет задачи по Максиму и Елене.
3. Вернитесь в очередь, измените черновик Анны и добавьте задачу. В очереди останутся три сметы на 702 000 ₽.
4. Скачайте CSV или отмените задачу. Обновление страницы очищает сеанс.

[Обсудить пилот для своей студии](https://t.me/RevenueContract)

## Scope and architecture

Fixed synthetic quotes → exclusion rules → manual draft review → local task queue → CSV.

This standalone implementation illustrates one workflow from Revenue Contract OS. No production code, CRM access, message delivery, tracking, AI calls or customer data. The contact link opens Telegram only on request. Drafts are templates. A threshold change affects pending reviews and preserves prepared tasks.

## Run locally

Download the repository ZIP, extract it and open `docs/index.html`. No build step. Run `node --test test.js` with Node.js 24 to verify the rules and CSV escaping.

- [Decision rules and export](docs/rules.js)
- [Sample data and UI](docs/app.js)
- [Checks](test.js)
