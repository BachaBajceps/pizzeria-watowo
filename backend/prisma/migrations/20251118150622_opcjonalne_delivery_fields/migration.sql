-- AlterTable
ALTER TABLE "Order" ALTER COLUMN "deliveryAddress" DROP NOT NULL,
ALTER COLUMN "deliveryCity" DROP NOT NULL,
ALTER COLUMN "deliveryPostalCode" DROP NOT NULL,
ALTER COLUMN "deliveryPhone" DROP NOT NULL;
