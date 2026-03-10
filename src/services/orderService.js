const orderModel = require("../models/orderModel");

// Mapping: transforma o body recebido para o formato do banco
const mapOrder = (body) => ({
  orderId: body.numeroPedido,
  value: body.valorTotal,
  creationDate: new Date(body.dataCriacao).toISOString(),
  items: body.items.map((item) => ({
    productId: parseInt(item.idItem),
    quantity: item.quantidadeItem,
    price: item.valorItem,
  })),
});

const createOrder = async (body) => {
  const mapped = mapOrder(body);
  await orderModel.create(mapped);
  return mapped;
};

const getOrderById = async (orderId) => {
  const order = await orderModel.findById(orderId);
  if (!order) throw new Error("Pedido não encontrado.");
  return order;
};

const listOrders = async () => {
  return await orderModel.findAll();
};

const updateOrder = async (orderId, body) => {
  const exists = await orderModel.findById(orderId);
  if (!exists) throw new Error("Pedido não encontrado.");

  const mapped = mapOrder(body);
  await orderModel.update(orderId, mapped);
  return { ...mapped, orderId };
};

const deleteOrder = async (orderId) => {
  const exists = await orderModel.findById(orderId);
  if (!exists) throw new Error("Pedido não encontrado.");

  await orderModel.remove(orderId);
};

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrder,
  deleteOrder,
};
