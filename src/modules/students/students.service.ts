import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateStudentDto } from '../auth/dto/register.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class StudentsService {
    constructor(private prisma: PrismaService, private jwtService: JwtService) { }

    async createStudent(payload: CreateStudentDto) {
        const existUser = await this.prisma.student.findUnique({
            where: {
                phone: payload.phone
            }
        })

        if (existUser) {
            throw new ConflictException("Bunday user mavjud")
        }
        
        let student = await this.prisma.student.create({
            data: payload
        })


        return {
            success: true,
            message: "Student succesfully registered",
            accesToken: this.jwtService.sign({ id: student.id, role: "student" }, { secret: process.env.SECRET_KEY })
        }

    }
}
