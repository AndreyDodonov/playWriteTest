# playwrite_test

Для тестов взял свой сайт [Engknow](https://engknow.ru)
Тесты со временем могут начать падать, так как планируется доработка сайта. Но результат на данный моемент запечатлён на скриншоте )

Использвался bun и ts. 

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

To run test:

```bash
bunx playwright test
```

This project was created using `bun init` in bun v1.4.2. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

у Bun есть свой встроенный bun test, но для Playwright нужен именно его родной тест-раннер (@playwright/test), поэтому тесты запускаем через bunx playwright test, а не bun test.

Результат тестов в отчете:

![alt text](image1.png)