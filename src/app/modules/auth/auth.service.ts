import bcrypt from "bcrypt";
import prisma from "../../config/prisma";



interface RegisterPayload {

  name: string;

  email: string;

  password: string;

  phone?: string;

  address?: string;

  role?: "CUSTOMER" | "PROVIDER";

}



const registerUser = async (
  payload: RegisterPayload
) => {


  const existingUser = await prisma.user.findUnique({

    where:{
      email: payload.email
    }

  });


  if(existingUser){

    throw new Error(
      "User already exists with this email"
    );

  }



  const hashedPassword = await bcrypt.hash(
    payload.password,
    10
  );



  const user = await prisma.user.create({

    data:{

      name: payload.name,

      email: payload.email,

      password: hashedPassword,

      phone: payload.phone,

      address: payload.address,

      role: payload.role ?? "CUSTOMER"

    },

    select:{

      id:true,

      name:true,

      email:true,

      phone:true,

      address:true,

      role:true,

      status:true,

      createdAt:true

    }

  });



  return user;

};



export const AuthService = {

  registerUser,

};