CREATE TABLE IF NOT EXISTS "Order" (
  "orderId"      VARCHAR(100) PRIMARY KEY,
  "value"        NUMERIC(10, 2) NOT NULL,
  "creationDate" TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS "Items" (
  "id"        SERIAL PRIMARY KEY,
  "orderId"   VARCHAR(100) NOT NULL REFERENCES "Order"("orderId") ON DELETE CASCADE,
  "productId" INTEGER NOT NULL,
  "quantity"  INTEGER NOT NULL,
  "price"     NUMERIC(10, 2) NOT NULL
);
