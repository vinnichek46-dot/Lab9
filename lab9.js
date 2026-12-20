// Лабораторная работа № 9. Асинхронный JavaScript
// Запуск: node lab9.js (Node 18+) или вставить в консоль браузера.

// ---------- Задание 1 (4 балла): три асинхронные функции + await ----------

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadUsers() {
  console.log("Загрузка пользователей...");
  await delay(1000);
  console.log("Пользователи загружены");
  return ["Иван", "Анна", "Пётр"];
}

async function loadProducts() {
  console.log("Загрузка товаров...");
  await delay(1500);
  console.log("Товары загружены");
  return ["Ноутбук", "Мышь", "Клавиатура"];
}

async function loadOrders() {
  console.log("Загрузка заказов...");
  await delay(500);
  console.log("Заказы загружены");
  return [101, 102, 103];
}

async function runTasksSequentially() {
  console.log("=== Задание 1: поочерёдный запуск ===");
  const users = await loadUsers();
  const products = await loadProducts();
  const orders = await loadOrders();
  console.log("Результаты:", { users, products, orders });
}

// ---------- Задание 2 (2 балла): fetch + JSONPlaceholder ----------

async function showPostTitles() {
  console.log("=== Задание 2: заголовки постов ===");
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    const posts = await response.json();
    posts.forEach((post) => console.log(`${post.id}. ${post.title}`));
  } catch (error) {
    console.error("Не удалось получить посты:", error.message);
  }
}

// ---------- Задание 3 (3 балла): курсы валют Беларусбанка ----------

async function showExchangeRates() {
  console.log("=== Задание 3: курсы валют Беларусбанка ===");
  try {
    const response = await fetch("https://belarusbank.by/api/kursExchange");
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    const data = await response.json();
    // API возвращает массив отделений; берём первое
    const rates = data[0];
    console.log(`Город: ${rates.city}, адрес: ${rates.street} ${rates.home_number}`);
    console.log(`USD: покупка ${rates.USD_in}, продажа ${rates.USD_out}`);
    console.log(`EUR: покупка ${rates.EUR_in}, продажа ${rates.EUR_out}`);
    console.log(`RUB: покупка ${rates.RUB_in}, продажа ${rates.RUB_out}`);
  } catch (error) {
    // В браузере запрос может блокироваться политикой CORS
    console.error("Не удалось получить курсы валют:", error.message);
  }
}

// ---------- Запуск ----------

async function main() {
  await runTasksSequentially();
  await showPostTitles();
  await showExchangeRates();
}

main();