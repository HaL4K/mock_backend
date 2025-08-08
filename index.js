const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const getOrders = () => {
  const data = fs.readFileSync("orders.json", "utf-8");
  return JSON.parse(data);
};

const saveOrders = (orders) => {
  fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));
};

app.get("/orders", (req, res) => {
  res.json(getOrders());
});

app.post("/orders", (req, res) => {
  const orders = getOrders();
  const newOrder = { id: Date.now(), ...req.body };
  orders.push(newOrder);
  saveOrders(orders);
  res.status(201).json(newOrder);
});

app.delete("/orders/:id", (req, res) => {
  const orders = getOrders();
  const updated = orders.filter((order) => order.id != req.params.id);
  saveOrders(updated);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Mock backend running at http://localhost:${PORT}`);
});
