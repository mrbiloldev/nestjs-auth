import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { LoginDto, CreateUserDto } from './dto/register.dto';
import argon from "argon2"
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
        
    ){}

    async getAll(){
        return {
            success: true,
            data: await this.prisma.user.findMany()
        }
    }

    async register(payload: CreateUserDto){
        const hashPassword=await argon.hash(payload.password)
        const existUser=await this.prisma.user.findUnique({
            where: {
                phone: payload.phone
            }
        })

        if(existUser){
            throw new ConflictException("Bunday user mavjud")
        }

        let newUser=await this.prisma.user.create({
            data: {
                ...payload,
                password: hashPassword
            }
        })

        return {
            success: true,
            message: "User succesfully registered",
            accesToken: this.jwtService.sign({id: newUser.id, role: newUser.role},{secret: process.env.SECRET_KEY})
        }
    }

    async login(payload: LoginDto){
        let existUser=await this.prisma.user.findUnique({
            where: {phone: payload.phone}
        })

        if(!existUser){
            throw new ForbiddenException("Phone or password invalid")
        }

        if(!argon.verify(existUser.password, payload.password)){
            throw new ForbiddenException("Phone or password invalid")
        }
         return {
            success: true,
            message: "User succesfully login",
            accesToken: this.jwtService.sign({id: existUser.id, role: existUser.role},{secret: process.env.SECRET_KEY})
        }
    }
}
