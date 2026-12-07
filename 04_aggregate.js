db = db.getSiblingDB("OnlineStore_Shyngys");

print("1. Пять самых дорогих товаров:");
console.table(db.products.find({}, { _id: 0, product_id: 1, name: 1, price: 1 }).sort({ price: -1 }).limit(5).toArray());

print("2. Средняя цена товаров по категориям:");
console.table(db.products.aggregate([
  { $group: { _id: "$category", avg_price: { $avg: "$price" } } },
  { $project: { _id: 0, category: "$_id", avg_price: { $round: ["$avg_price", 2] } } },
  { $sort: { category: 1 } }
]).toArray());

print("3. Общая стоимость товаров на складе:");
console.table(db.products.aggregate([
  { $group: { _id: null, total_stock_value: { $sum: { $multiply: ["$price", "$quantity"] } } } },
  { $project: { _id: 0, total_stock_value: 1 } }
]).toArray());

print("4. Количество заказов у каждого покупателя:");
console.table(db.orders.aggregate([
  { $group: { _id: "$customer_id", orders_count: { $sum: 1 } } },
  { $project: { _id: 0, customer_id: "$_id", orders_count: 1 } },
  { $sort: { customer_id: 1 } }
]).toArray());

print("5. Общая сумма продаж по завершённым заказам:");
console.table(db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: { _id: null, total_sales: { $sum: "$total_amount" }, orders_count: { $sum: 1 } } },
  { $project: { _id: 0, total_sales: 1, orders_count: 1 } }
]).toArray());
