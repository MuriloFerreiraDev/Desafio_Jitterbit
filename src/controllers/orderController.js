const orderService = require("../services/orderService");

const createOrder = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json({ message: "Pedido criado com sucesso!", order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.orderId);
    res.status(200).json(order);
  } catch (error) {
    const status = error.message === "Pedido não encontrado." ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};

const listOrders = async (req, res) => {
  try {
    const orders = await orderService.listOrders();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const order = await orderService.updateOrder(req.params.orderId, req.body);
    res.status(200).json({ message: "Pedido atualizado com sucesso!", order });
  } catch (error) {
    const status = error.message === "Pedido não encontrado." ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    await orderService.deleteOrder(req.params.orderId);
    res.status(200).json({ message: "Pedido deletado com sucesso!" });
  } catch (error) {
    const status = error.message === "Pedido não encontrado." ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrder,
  deleteOrder,
};
