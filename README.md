# О проекте / Project Overview

Реализован интерфейс для управления списком пользователей. Проект включает в себя полноценный CRUD-функционал (Create, Read, Update, Delete) с использованием мокового API (Mock API) для имитации работы реального сервера.

## Использованный стек (Tech Stack)

![Vue.js](https://img.shields.io/badge/Vue_3_Composition_API-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![TypeScript](https://img.shields.io/badge/TypeScript_5-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

---

## Запуск проекта (Getting Started)

Для запуска проекта локально на вашей машине, убедитесь, что у вас установлен `bun` (или другой пакетный менеджер, например `npm`/`yarn`). Выполните следующие команды в терминале:

Клонируйте репозиторий:

```bash
git clone https://github.com/zhanswontmiss/vue-crud-app
cd vue-crud-app
```

Установите зависимости:

```bash
bun install
```

Запустите dev-сервер:

```bash
bun run dev
```

---

## Какие решения были приняты (Architecture Details)

1. **Компонентная архитектура (Separation of Concerns)**
   * Я разделил логику на умный "контейнер" (`App.vue`), который управляет состоянием, и компоненты представления (`UsersList.vue` для таблицы и переиспользуемую `UserForm.vue` для создания/обновления).
   * Компоненты общаются друг с другом по правильному паттерну Vue: *Props down, Events up* (`emit`).

2. **Работа с внешними зависимостями (Mock API)**
   * Чтобы симулировать реальную сетевую задержку, был создан модуль `api.service.ts` со встроенными `setTimeout` и возвратом `Promise`.
   * Для предотвращения мутаций данных (багов по ссылке) мок-API возвращает клонированные объекты `resolve({...user})`.

3. **Локальное состояние (Composables)**
   * Вместо подключения тяжелого Pinia для простого интерфейса, я использовал паттерн Composables (файл `useUsers.ts`).
   * Хук инкапсулирует реактивный список пользователей, а также управляет состояниями загрузки (`isLoading`) и обрабатывает потенциальные ошибки интерфейса через конструкцию `try...catch...finally`.

4. **Интерфейс (UI)**
   * Дизайн реализован с помощью Tailwind CSS (версии 4) с использованием шрифта Inter.

---

## Что можно улучшить (Future Improvements)

* **Валидация Форм**: Добавить библиотеку для строгой валидации полей (например, `Zod` или `VeeValidate`), чтобы выводить сообщения об ошибках (слишком короткое имя, неверный формат) прямо под инпутами.
* **Масштабное состояние**: При появлении других сущностей (например, "Школы" или "Курсы"), перейти на стейт-менеджер Pinia.
* **Пагинация и Поиск**: Добавить функции фильтрации и пагинации для таблицы, чтобы интерфейс не тормозил при выгрузке 1000+ элементов.
