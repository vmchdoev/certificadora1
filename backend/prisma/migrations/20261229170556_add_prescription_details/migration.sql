/*
  Warnings:

  - Added the required column `title` to the `prescriptions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "prescriptions" ADD COLUMN     "notes" TEXT,
ADD COLUMN     "prescription_date" DATE,
ADD COLUMN     "title" TEXT NOT NULL;
