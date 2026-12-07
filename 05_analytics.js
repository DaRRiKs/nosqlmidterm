db = db.getSiblingDB("OnlineStore_Shyngys");

print("Выручка по категориям товаров (завершённые заказы):");
console.table(db.orders.aggregate([
  { $match: { status: "completed" } },
  { $unwind: "$items" },
  { $lookup: { from: "products", localField: "items.product_id", foreignField: "product_id", as: "product" } },
  { $unwind: "$product" },
  { $group: { _id: "$product.category", revenue: { $sum: { $multiply: ["$items.quantity", "$items.price"] } } } },
  { $sort: { revenue: -1 } },
  { $project: { _id: 0, "Категория": "$_id", "Выручка, тенге": "$revenue" } }
]).toArray());

print("Назначение этапов pipeline:");
print("$match - отбирает только заказы со статусом completed.");
print("$unwind - разворачивает массив items, чтобы каждая позиция заказа стала отдельным документом.");
print("$lookup - подтягивает документ товара из products по items.product_id, чтобы узнать категорию.");
print("$unwind - превращает массив product из $lookup во вложенный документ.");
print("$group - группирует позиции по категории и суммирует quantity × price на момент заказа.");
print("$sort - сортирует категории по выручке по убыванию.");
print("$project - формирует итоговые поля «Категория» и «Выручка, тенге».");
