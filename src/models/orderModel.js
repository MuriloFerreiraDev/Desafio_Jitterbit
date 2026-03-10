const pool = require("../database/db");

const create = async (order) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO "Order" ("orderId", "value", "creationDate") VALUES ($1, $2, $3)`,
      [order.orderId, order.value, order.creationDate]
    );

    for (const item of order.items) {
      await client.query(
        `INSERT INTO "Items" ("orderId", "productId", "quantity", "price") VALUES ($1, $2, $3, $4)`,
        [order.orderId, item.productId, item.quantity, item.price]
      );
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const findById = async (orderId) => {
  const orderResult = await pool.query(
    `SELECT * FROM "Order" WHERE "orderId" = $1`,
    [orderId]
  );

  if (orderResult.rows.length === 0) return null;

  const itemsResult = await pool.query(
    `SELECT * FROM "Items" WHERE "orderId" = $1`,
    [orderId]
  );

  return { ...orderResult.rows[0], items: itemsResult.rows };
};

const findAll = async () => {
  const ordersResult = await pool.query(`SELECT * FROM "Order"`);

  const orders = await Promise.all(
    ordersResult.rows.map(async (order) => {
      const itemsResult = await pool.query(
        `SELECT * FROM "Items" WHERE "orderId" = $1`,
        [order.orderId]
      );
      return { ...order, items: itemsResult.rows };
    })
  );

  return orders;
};

const update = async (orderId, order) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(
      `UPDATE "Order" SET "value" = $1, "creationDate" = $2 WHERE "orderId" = $3`,
      [order.value, order.creationDate, orderId]
    );

    await client.query(`DELETE FROM "Items" WHERE "orderId" = $1`, [orderId]);

    for (const item of order.items) {
      await client.query(
        `INSERT INTO "Items" ("orderId", "productId", "quantity", "price") VALUES ($1, $2, $3, $4)`,
        [orderId, item.productId, item.quantity, item.price]
      );
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const remove = async (orderId) => {
  await pool.query(`DELETE FROM "Order" WHERE "orderId" = $1`, [orderId]);
};

module.exports = { create, findById, findAll, update, remove };
