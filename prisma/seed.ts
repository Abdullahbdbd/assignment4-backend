import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";


const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});


const prisma = new PrismaClient({
  adapter,
});


async function main() {


  const password = await bcrypt.hash(
    "admin123",
    10
  );


  const admin = await prisma.user.upsert({

    where:{
      email:"admin@gearup.com"
    },

    update:{},

    create:{
      name:"GearUp Admin",
      email:"admin@gearup.com",
      password,
      role:"ADMIN"
    }

  });


  console.log("Admin created:", admin.email);

}


main()
.then(async()=>{

  await prisma.$disconnect();

})
.catch(async(error)=>{

  console.log(error);

  await prisma.$disconnect();

  process.exit(1);

});