db = db.getSiblingDB("OnlineStore_Shyngys");

print("Пять самых дорогих завершённых заказов:");
console.table(db.orders.aggregate([
  { $match: { status: "completed" } },
  { $lookup: { from: "customers", localField: "customer_id", foreignField: "customer_id", as: "customer" } },
  { $unwind: "$customer" },
  {
    $project: {
      _id: 0,
      full_name: "$customer.full_name",
      city: "$customer.city",
      order_id: 1,
      order_date: 1,
      distinct_products: { $size: { $setUnion: ["$items.product_id", []] } },
      total_amount: 1,
      status: 1
    }
  },
  { $sort: { total_amount: -1 } },
  { $limit: 5 }
]).toArray());
