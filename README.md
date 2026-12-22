# SF_Kanban_board

## Основные задачи
Развернуть React-приложение с использованием create-react-app.
Следуя правилам компонентного подхода, разбить Канбан-доску на смысловые блоки, сверстать интерфейс.
Реализовать функционал, описанный ниже (см. раздел Функциональные требования ↓).
   Макет в Figma 

## Функциональные требования
Исходное состояние
Исходная Канбан-доска должна иметь 4 блока с задачами:

Backlog (задачи, которые требуют уточнения перед тем, как брать их в работу);
Ready (задачи, которые могут быть взяты в работу);
In progress (задачи, которые уже в работе);
Finished (законченные задачи).
Подсказка: На начальном этапе (до подключения localStorage) можно использовать заглушку (mock) — объект с необходимыми данными.
Например:

```
const dataMock = [
   {
        title: 'backlog',
        issues: [
            {
                id: '12345',
                name: 'Sprint bugfix',
	    description: ‘Fix all the bugs’
            }
        ]
   },
   // и так далее
]
```
### Примечание: вам не обязательно использовать именно такую структуру данных, как в примере выше. Структура может быть любой на ваше усмотрение.

Должен быть реализован следующий функционал:
1. Добавление новой задачи
Первоначально каждая задача всегда размещается в бэклоге — для анализа. При клике на кнопку + Add card в карточке Backlog должно появляться поле ввода в конце списка, между последней задачей и кнопкой. При этом кнопка + Add card должна меняться на Submit. 

Алгоритм добавления задачи:  

Нажали кнопку + Add card → появилось поле для редактирования → ввели название → нажали кнопку Submit — задача появилась в бэклоге (при условии, что название введено).

Нельзя добавить в список задачу с отсутствующим названием. Если при нажатии Submit поле с названием пустое, в список ничего не добавляется.

2. Перемещение задач между списками
Задачи для списка Ready берутся из Backlog. При клике на + Add card в карточке Ready, в конце списка появляется дропдаун с задачами из списка Backlog. После клика на задачу из дропдауна она должна появиться в списке Ready последней, при этом эта задача должна быть удалена из Backlog.

Если Backlog пустой (в списке нет задач), то кнопка + Add card в списке Ready должна быть неактивна, то есть при клике на неё ничего не происходит. Неактивной кнопке нужно назначить атрибут disabled. Активная и неактивная кнопки должны отличаться визуально: например, цветом и отсутствием cursor: pointer.

Остальные списки (In progress и Finished) работают по тому же принципу. Задачи для списка In progress берутся из Ready, а задачи для списка Finished — из In progress.

3. Сохранение внесённых изменений
Любые изменения, внесенные в приложение (добавление новых задач, перемещение задач между списками, изменение описания задачи), должны сохраняться в localStorage.

При загрузке приложения должны отображаться задачи, записанные в localStorage (или пустые списки, если в localStorage ничего нет). Если внести изменения и обновить страницу, то изменения должны сохраниться.

4. Детальная страница задачи
Добавьте возможность перехода на отдельную страницу какой-либо задачи в списке при клике на её заголовок.

Страница с задачей должна иметь URL, отличный от того, который используется для главной страницы. URL должен содержать id задачи. Пример: localhost:3000/tasks/12345 откроет страницу задачи с id 12345.

О том, как именно реализовать такой переход, написано подробнее в разделе «Требования к React».

На детальной странице задачи должны быть выведены название задачи и её описание. Если описания нет, вывести вместо него фразу "This task has no description".

Поле с описанием должно быть редактируемым. Реализовать эту функцию можете как угодно. Например, добавить возможность редактирования при клике на текст или сделать специальную кнопку, которая позволит отредактировать описание.

При клике на крестик в правом верхнем углу осуществляется переход обратно на главную страницу.

5. Вывод количества задач в футер
В футере должно быть выведено количество активных и завершенных задач.

Active tasks — отображает количество задач в списке Backlog.
Finished tasks — отображает количество задач в списке Finished.

6. Выпадающее меню пользователя
Реализуйте выпадающий список, который будет появляться при клике на блок в правом верхнем углу страницы — аватар пользователя со стрелкой.

Стрелочка рядом с аватаром должна смотреть вверх, когда меню открыто, и вниз, когда меню закрыто.

При клике на пункты меню ничего не происходит, но нужно добавить выделение пунктов при наведении курсора (например, поменять цвет текста или добавить подчеркивание).

## Требования к React
Интерфейс должен быть поделён на компоненты. Перед началом работы хорошенько обдумайте, какие компоненты вы будете использовать. Деление на компоненты должно быть логичным и оправданным.
После того как определитесь с делением на компоненты, подумайте о том, как верно организовать файловую структуру.
Следуйте принципам модульности (используйте export, import).
Используйте Typescript для описания типов данных.
Используйте Synthetic events для работы с событиями.
Для вывода разного состояния элементов в зависимости от действий пользователя (пример: раскрытое/свернутое меню пользователя) используйте условный рендеринг.
Для реализации отдельных страниц для каждой задачи и перехода между страницами используйте библиотеку react-router.
Для ключевых React-компонентов необходимо добавить тесты.
При написании кода старайтесь следовать принципам KISS (Keep It Short and Simple — не усложняй) и DRY (Don’t Repeat Yourself — не повторяйся).
## Требования к вёрстке и CSS
Вёрстка должна соответствовать макету. Добиваться Pixel Perfect соответствия не обязательно, но основные моменты должны быть соблюдены: цветовая гамма, шрифты, размеры, отступы.
Приложение должно корректно отображаться и на мобильных устройствах. Дизайн для мобильной версии вы можете найти в макете.
Соблюдайте семантическую вёрстку. В приложении должны присутствовать разделы <header>, <main> и <footer>. Кнопки должна быть реализованы элементом <button>, элементы дропдауна — списком <select> и так далее.
При наведении курсора на любые кликабельные элементы должен появляться cursor: pointer.
Учитывайте состояния кнопки + Add card — активная и неактивная.
Если кнопка активна, её внешний вид должен соответствовать макету. При наведении она должна подсвечиваться (менять цвет), а курсор должен меняться на pointer.
Если кнопка неактивна (назначен атрибут disabled), её цвет должен отличаться от активного состояния, кнопка не должна реагировать на наведение курсора (цвет остаётся таким же, не появляется курсор pointer).
Можете использовать любой вариант подключения стилей на ваше усмотрение: общий файл стилей проекта, CSS-модули или специальные React-библиотеки для стилизации компонентов (например, Styled Components).
Использовать селекторы по тегу и id для задания стилей нельзя. Используйте классы.
## Прочие требования
Пишите код аккуратно, с соблюдением форматирования и отступов.
Старайтесь давать компонентам, переменным и функциям осмысленные имена.
Старайтесь использовать современный ES6 синтаксис: стрелочные функции, декомпозицию, spread и т.д.
При размещении проекта на GitHub не забывайте добавить папку node_modules в файл .gitignore, чтобы она не попала в ваш репозиторий. О том, как настроить .gitignore и почему папки node_modules не должно быть в репозитории, можете прочитать в этой статье.

## Русская версия

### О проекте

Awesome Kanban Board — это учебное веб-приложение для управления задачами, созданное с использованием React и TypeScript. Приложение реализует Kanban-доску с четырьмя колонками, позволяющую отслеживать ход выполнения задач.

### Возможности

- Создание новых задач в колонке Backlog.
- Перемещение задач только в следующую колонку.
- Четыре статуса задач: Backlog, Ready, In Progress и Finished.
- Просмотр подробной информации о задаче на отдельной странице.
- Редактирование описания задачи.
- Автоматическое сохранение задач и изменений в `localStorage`.
- Отображение количества активных и завершённых задач.
- Выпадающее меню пользователя.
- Адаптивная верстка для разных размеров экрана.

### Технологии

- React 18
- TypeScript
- Create React App
- React Router
- CSS
- Local Storage
- Jest
- React Testing Library
- ESLint
- Prettier

### Установка и запуск

Для запуска проекта локально:

1. Клонируйте репозиторий:

   ```bash
   git clone https://github.com/Andrey-Shum/SF_Kanban_board.git
   ```

2. Перейдите в папку проекта:

   ```bash
   cd SF_Kanban_board
   ```

3. Установите зависимости:

   ```bash
   npm install
   ```

4. Запустите приложение:

   ```bash
   npm start
   ```

Приложение будет доступно по адресу:

`http://localhost:3000`

### Доступные команды

| Команда | Описание |
|---|---|
| `npm start` | Запуск приложения в режиме разработки |
| `npm test` | Запуск тестов в интерактивном режиме |
| `npm test -- --watchAll=false` | Однократный запуск всех тестов |
| `npm run lint` | Проверка кода с помощью ESLint |
| `npm run format` | Форматирование кода с помощью Prettier |
| `npm run format:check` | Проверка форматирования |
| `npm run build` | Создание production-сборки |

### Работа с задачами

При первом запуске приложения отображается начальный набор задач.

Новая задача создаётся в колонке Backlog. Название задачи обязательно: пустые названия не допускаются.

Задачи можно перемещать только вперёд по следующей последовательности:

`Backlog → Ready → In Progress → Finished`

Перемещение назад не предусмотрено.

При нажатии на карточку задачи открывается отдельная страница с подробной информацией. На ней можно просмотреть и отредактировать описание задачи.

Если описание отсутствует, отображается сообщение:

`This task has no description`

Все задачи и изменения сохраняются в браузере с помощью `localStorage` под ключом `kanban-tasks`.

### Структура проекта

```text
SF_Kanban_board/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── index.html
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AddTaskForm.tsx
│   │   ├── Board.tsx
│   │   ├── Column.tsx
│   │   ├── TaskCard.tsx
│   │   └── UserMenu.tsx
│   ├── data/
│   │   ├── initialTasks.ts
│   │   └── taskTransitions.ts
│   ├── pages/
│   │   └── TaskDetails.tsx
│   ├── types/
│   │   └── Task.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   ├── index.css
│   └── setupTests.ts
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### Тестирование и качество кода

Для тестирования компонентов используется Jest и React Testing Library.

На момент подготовки документации проект содержит 24 теста в 7 тестовых наборах.

Проверки проекта:

```bash
npm test -- --watchAll=false
npm run lint
npm run format:check
npm run build
```

### Примечания

- Данные задач хранятся локально в браузере пользователя.
- Меню пользователя является демонстрационным интерфейсом. Настоящая авторизация и управление учётной записью не реализованы.
- Для production-сборки используется команда `npm run build`.

---

## English Version

### About the Project

Awesome Kanban Board is an educational web application for task management, built with React and TypeScript. It provides a Kanban board with four columns to help users track task progress.

### Features

- Create new tasks in the Backlog column.
- Move tasks only to the next column.
- Four task statuses: Backlog, Ready, In Progress, and Finished.
- View detailed task information on a separate page.
- Edit task descriptions.
- Automatically save tasks and changes to `localStorage`.
- Display the number of active and finished tasks.
- User dropdown menu.
- Responsive layout for different screen sizes.

### Technologies

- React 18
- TypeScript
- Create React App
- React Router
- CSS
- Local Storage
- Jest
- React Testing Library
- ESLint
- Prettier

### Installation and Setup

To run the project locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Andrey-Shum/SF_Kanban_board.git
   ```

2. Navigate to the project directory:

   ```bash
   cd SF_Kanban_board
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

The application will be available at:

`http://localhost:3000`

### Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start the development server |
| `npm test` | Run tests in interactive mode |
| `npm test -- --watchAll=false` | Run all tests once |
| `npm run lint` | Check code using ESLint |
| `npm run format` | Format code using Prettier |
| `npm run format:check` | Check code formatting |
| `npm run build` | Create a production build |

### Task Workflow

An initial set of tasks is displayed when the application is launched for the first time.

New tasks are created in the Backlog column. A task title is required, and empty titles are not allowed.

Tasks can only move forward through the following workflow:

`Backlog → Ready → In Progress → Finished`

Moving tasks backwards is not supported.

Clicking a task card opens a separate page with detailed task information. Users can view and edit the task description.

If a task has no description, the following message is displayed:

`This task has no description`

All tasks and changes are saved in the browser using `localStorage` with the `kanban-tasks` key.

### Project Structure

```text
SF_Kanban_board/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── index.html
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AddTaskForm.tsx
│   │   ├── Board.tsx
│   │   ├── Column.tsx
│   │   ├── TaskCard.tsx
│   │   └── UserMenu.tsx
│   ├── data/
│   │   ├── initialTasks.ts
│   │   └── taskTransitions.ts
│   ├── pages/
│   │   └── TaskDetails.tsx
│   ├── types/
│   │   └── Task.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   ├── index.css
│   └── setupTests.ts
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### Testing and Code Quality

Jest and React Testing Library are used for component testing.

At the time of writing, the project contains 24 tests across 7 test suites.

Project checks:

```bash
npm test -- --watchAll=false
npm run lint
npm run format:check
npm run build
```

### Notes

- Task data is stored locally in the user's browser.
- The user menu is a UI demonstration. Actual authentication and account management are not implemented.
- Use `npm run build` to create a production build.
