db = db.getSiblingDB("OnlineStore_Shyngys");

print("1. Товары категории «Электроника»:");
console.table(db.products.find({ category: "Электроника" }, { _id: 0 }).toArray());

print("2. Товары с ценой от 50 000 до 300 000 тенге:");
console.table(db.products.find({ price: { $gte: 50000, $lte: 300000 } }, { _id: 0 }).toArray());

print("3. Товары с количеством на складе меньше 10:");
console.table(db.products.find({ quantity: { $lt: 10 } }, { _id: 0 }).toArray());

print("4. Покупатели из Алматы или Астаны:");
console.table(db.customers.find({ city: { $in: ["Алматы", "Астана"] } }, { _id: 0 }).toArray());

print("5. Заказы с суммой больше 200 000 тенге:");
console.table(db.orders.find({ total_amount: { $gt: 200000 } }, { _id: 0, items: 0 }).toArray());
