/*
  Warnings:

  - You are about to drop the column `name` on the `AdminUser` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Industry` table. All the data in the column will be lost.
  - You are about to drop the column `icon` on the `Industry` table. All the data in the column will be lost.
  - You are about to drop the column `order` on the `Industry` table. All the data in the column will be lost.
  - You are about to drop the column `published` on the `Industry` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `order` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `published` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `shortName` on the `Product` table. All the data in the column will be lost.
  - Added the required column `iconName` to the `Industry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sortOrder` to the `Industry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fullDescription` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `iconName` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortDescription` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sortOrder` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Made the column `specs` on table `Product` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "SubmissionStatus" AS ENUM ('new', 'read', 'archived');

-- AlterTable
ALTER TABLE "AdminUser" DROP COLUMN "name";

-- AlterTable
ALTER TABLE "ContactSubmission" ADD COLUMN     "status" "SubmissionStatus" NOT NULL DEFAULT 'new';

-- AlterTable
ALTER TABLE "Industry" DROP COLUMN "createdAt",
DROP COLUMN "icon",
DROP COLUMN "order",
DROP COLUMN "published",
ADD COLUMN     "iconName" TEXT NOT NULL,
ADD COLUMN     "sortOrder" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "createdAt",
DROP COLUMN "description",
DROP COLUMN "order",
DROP COLUMN "published",
DROP COLUMN "shortName",
ADD COLUMN     "fullDescription" TEXT NOT NULL,
ADD COLUMN     "iconName" TEXT NOT NULL,
ADD COLUMN     "shortDescription" TEXT NOT NULL,
ADD COLUMN     "sortOrder" INTEGER NOT NULL,
ALTER COLUMN "specs" SET NOT NULL;
