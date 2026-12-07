db = db.getSiblingDB("OnlineStore_Shyngys");

print("1. Увеличение цены товара на 15%");
print("До:");
console.table(db.products.find({ product_id: 3 }, { _id: 0 }).toArray());
db.products.updateOne({ product_id: 3 }, [{ $set: { price: { $round: [{ $multiply: ["$price", 1.15] }, 0] } } }]);
print("После:");
console.table(db.products.find({ product_id: 3 }, { _id: 0 }).toArray());

print("2. Уменьшение количества товара на 3");
const stockProduct = db.products.find({ quantity: { $gte: 3 } }).sort({ product_id: 1 }).limit(1).next();
print("До:");
console.table(db.products.find({ product_id: stockProduct.product_id }, { _id: 0 }).toArray());
db.products.updateOne({ product_id: stockProduct.product_id }, { $inc: { quantity: -3 } });
print("После:");
console.table(db.products.find({ product_id: stockProduct.product_id }, { _id: 0 }).toArray());

print("3. Изменение статуса заказа с new на completed");
const newOrder = db.orders.find({ status: "new" }).sort({ order_id: 1 }).limit(1).next();
print("До:");
console.table(db.orders.find({ order_id: newOrder.order_id }, { _id: 0, items: 0 }).toArray());
db.orders.updateOne({ order_id: newOrder.order_id }, { $set: { status: "completed" } });
print("После:");
console.table(db.orders.find({ order_id: newOrder.order_id }, { _id: 0, items: 0 }).toArray());

print("4. Добавление поля available всем товарам");
print("До:");
console.table(db.products.find({}, { _id: 0, product_id: 1, name: 1, quantity: 1, available: 1 }).toArray());
db.products.updateMany({}, [{ $set: { available: { $cond: [{ $gt: ["$quantity", 0] }, true, false] } } }]);
print("После:");
console.table(db.products.find({}, { _id: 0, product_id: 1, name: 1, quantity: 1, available: 1 }).toArray());

print("5. Удаление покупателя без заказов");
const customerWithoutOrders = db.customers.findOne({ customer_id: { $nin: db.orders.distinct("customer_id") } }, { _id: 0 });
print("До удаления:");
console.table([customerWithoutOrders]);
db.customers.deleteOne({ customer_id: customerWithoutOrders.customer_id });
print("После удаления:");
printjson(db.customers.findOne({ customer_id: customerWithoutOrders.customer_id }));
print("Найдено документов с customer_id " + customerWithoutOrders.customer_id + ": " + db.customers.countDocuments({ customer_id: customerWithoutOrders.customer_id }));
