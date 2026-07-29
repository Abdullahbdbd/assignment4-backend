import bcrypt from "bcrypt";
import prisma from "../../config/prisma";
import jwt, { SignOptions } from "jsonwebtoken";
import { createToken } from "../../utils/jwt";
import { env } from "../../config";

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

const loginUser = async (
  email: string,
  password: string
) => {


  const user = await prisma.user.findUnique({

    where:{
      email
    }

  });


  if(!user){

    throw new Error(
      "User not found"
    );

  }


  const passwordMatched =
    await bcrypt.compare(
      password,
      user.password
    );


  if(!passwordMatched){

    throw new Error(
      "Invalid password"
    );

  }


 const token = createToken(
  {
    id: user.id,
    email: user.email,
    role: user.role,
  },
  env.JWT_SECRET!,
  env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
);

  return {

    accessToken: token,

    user: {

      id:user.id,

      name:user.name,

      email:user.email,

      role:user.role

    }

  };

};

const getMe = async (
  userId: string
) => {

  const user = await prisma.user.findUnique({

    where: {
      id: userId,
    },

    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      address: true,
      role: true,
      status: true,
      createdAt: true,
    },

  });

  return user;

};


export const AuthService = {

  registerUser,

  loginUser,

  getMe

};