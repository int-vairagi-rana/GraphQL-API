import { prismaClient } from "../lib/db.js";
import {createHmac , randomBytes } from 'node:crypto';
import JWT from "jsonwebtoken";

const JWT_TOKEN_SECRET = 'GraphqlServer';

export interface createUserPayload {
    firstName: string,
    lastName?: string | null,
    email: string,
    password: string
}

export interface getUserTokenPayload{
    email:string,
    password:string,
}

class UserService {

    private static generateHash(salt:string, password:string){
        const hashPassword = createHmac('sha512',salt).update(password).digest('hex');
        return hashPassword;
    }

    public static createUser(payload:createUserPayload){
        const { firstName , lastName , email , password} = payload;
        const salt = randomBytes(32).toString('hex');
        const hashPassword = UserService.generateHash(salt ,password);
        return prismaClient.user.create({
            data:{
                firstName,
                ...(lastName !== undefined && { lastName }),
                email,
                salt , 
                password:hashPassword

            }
        });

    }

    private static getUserByEmail(email:string){
        return prismaClient.user.findUnique({where:{email}})

    }

    public static decodeJWTToken(token:string) {
        return JWT.verify(token,JWT_TOKEN_SECRET);
    }


    public static async  getUserToken(payload:getUserTokenPayload){
        const {email , password} = payload;
        const user = await UserService.getUserByEmail(email);
        if(!user) throw new Error('User not found');


        const userSalt = user.salt;
        const userHashPassword = UserService.generateHash(userSalt,password);

        if(userHashPassword != user.password)  throw new Error('Incorrect password');

        //generate a token
        const token = JWT.sign({ id:user.id , email: user.email },JWT_TOKEN_SECRET);
        return token;

    }
    
}

export default UserService;