import bcrypt from "bcrypt";

import { readFileSync } from "node:fs";
import { Prisma } from "../generated/prisma/client";
import { prisma } from "../src/prisma.js";

const main = async () => {
  const brands = JSON.parse(

    readFileSync("./prisma/data/brands.json", "utf-8")
  ) as Prisma.BrandCreateManyInput[];
  const cars = JSON.parse(
    readFileSync("./prisma/data/cars.json", "utf-8")
  ) as Prisma.CarCreateManyInput[];


  await prisma.car.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.user.deleteMany();
  await prisma.brand.createMany({ data: brands });
  await prisma.car.createMany({ data: cars });

  await prisma.user.create({
    data: {
      firstname: "Test",
      lastname: "Bruger",
      email: "test@example.com",
      password: await bcrypt.hash("password", 10),
      role: "USER",
      zipcode: 9000,
      isActive: true
    }

  });
  console.log("Seeding completed");
};

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;  })
  .finally(() => prisma.$disconnect());

