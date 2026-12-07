db = db.getSiblingDB("OnlineStore_Shyngys");
db.dropDatabase();

db.createCollection("products");
db.createCollection("customers");
db.createCollection("orders");

db.products.createIndex({ product_id: 1 }, { unique: true });
db.customers.createIndex({ customer_id: 1 }, { unique: true });
db.orders.createIndex({ order_id: 1 }, { unique: true });

db.products.insertMany([
  { product_id: 1, name: "Смартфон Samsung Galaxy A55", category: "Электроника", manufacturer: "Samsung", price: 189990, quantity: 15 },
  { product_id: 2, name: "Ноутбук Lenovo IdeaPad 5", category: "Электроника", manufacturer: "Lenovo", price: 349990, quantity: 6 },
  { product_id: 3, name: "Наушники Sony WH-1000XM5", category: "Электроника", manufacturer: "Sony", price: 159990, quantity: 8 },
  { product_id: 4, name: "Планшет Apple iPad 10", category: "Электроника", manufacturer: "Apple", price: 229990, quantity: 0 },
  { product_id: 5, name: "Умные часы Huawei Watch GT 4", category: "Электроника", manufacturer: "Huawei", price: 99990, quantity: 25 },
  { product_id: 6, name: "Холодильник LG GA-B509", category: "Бытовая техника", manufacturer: "LG", price: 289990, quantity: 4 },
  { product_id: 7, name: "Стиральная машина Bosch Serie 4", category: "Бытовая техника", manufacturer: "Bosch", price: 249990, quantity: 12 },
  { product_id: 8, name: "Пылесос Dyson V12", category: "Бытовая техника", manufacturer: "Dyson", price: 279990, quantity: 5 },
  { product_id: 9, name: "Микроволновая печь Samsung MS23", category: "Бытовая техника", manufacturer: "Samsung", price: 45990, quantity: 20 },
  { product_id: 10, name: "Чехол для смартфона Spigen", category: "Аксессуары", manufacturer: "Spigen", price: 7990, quantity: 50 },
  { product_id: 11, name: "Зарядное устройство Anker 65W", category: "Аксессуары", manufacturer: "Anker", price: 19990, quantity: 30 },
  { product_id: 12, name: "Внешний аккумулятор Xiaomi 20000 mAh", category: "Аксессуары", manufacturer: "Xiaomi", price: 14990, quantity: 9 }
]);

db.customers.insertMany([
  { customer_id: 1, full_name: "Ахметов Ерлан Серикович", city: "Алматы", phone: "+77011234567", email: "ahmetov@mail.kz" },
  { customer_id: 2, full_name: "Иванова Мария Петровна", city: "Астана", phone: "+77022345678", email: "ivanova@mail.kz" },
  { customer_id: 3, full_name: "Нурланова Айгерим Болатовна", city: "Шымкент", phone: "+77053456789", email: "nurlanova@mail.kz" },
  { customer_id: 4, full_name: "Ким Сергей Викторович", city: "Алматы", phone: "+77074567890", email: "kim@mail.kz" },
  { customer_id: 5, full_name: "Жумабаев Дамир Асанович", city: "Караганда", phone: "+77085678901", email: "zhumabaev@mail.kz" },
  { customer_id: 6, full_name: "Омарова Динара Кайратовна", city: "Астана", phone: "+77476789012", email: "omarova@mail.kz" }
]);

const orders = [
  { order_id: 1, customer_id: 1, order_date: new Date("2025-01-15T10:30:00Z"), items: [{ product_id: 1, quantity: 1, price: 189990 }, { product_id: 10, quantity: 2, price: 7990 }], status: "completed" },
  { order_id: 2, customer_id: 2, order_date: new Date("2025-02-03T14:00:00Z"), items: [{ product_id: 6, quantity: 1, price: 289990 }, { product_id: 11, quantity: 1, price: 19990 }], status: "completed" },
  { order_id: 3, customer_id: 3, order_date: new Date("2025-02-20T09:15:00Z"), items: [{ product_id: 8, quantity: 1, price: 269990 }], status: "completed" },
  { order_id: 4, customer_id: 4, order_date: new Date("2025-03-05T16:45:00Z"), items: [{ product_id: 2, quantity: 1, price: 339990 }, { product_id: 3, quantity: 1, price: 159990 }, { product_id: 12, quantity: 2, price: 14990 }], status: "completed" },
  { order_id: 5, customer_id: 1, order_date: new Date("2025-03-18T11:00:00Z"), items: [{ product_id: 7, quantity: 1, price: 249990 }, { product_id: 9, quantity: 1, price: 45990 }], status: "completed" },
  { order_id: 6, customer_id: 6, order_date: new Date("2025-04-02T13:20:00Z"), items: [{ product_id: 5, quantity: 2, price: 99990 }, { product_id: 11, quantity: 1, price: 19990 }], status: "completed" },
  { order_id: 7, customer_id: 2, order_date: new Date("2025-04-10T17:05:00Z"), items: [{ product_id: 4, quantity: 1, price: 229990 }], status: "new" },
  { order_id: 8, customer_id: 3, order_date: new Date("2025-04-12T08:40:00Z"), items: [{ product_id: 10, quantity: 3, price: 7990 }, { product_id: 12, quantity: 1, price: 14990 }], status: "new" },
  { order_id: 9, customer_id: 4, order_date: new Date("2025-04-15T19:10:00Z"), items: [{ product_id: 1, quantity: 1, price: 189990 }], status: "new" }
];

orders.forEach(o => {
  o.total_amount = o.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
});

db.orders.insertMany(orders);

print("products: " + db.products.countDocuments());
print("customers: " + db.customers.countDocuments());
print("orders: " + db.orders.countDocuments());
