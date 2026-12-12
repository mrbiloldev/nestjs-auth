import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from '../auth/dto/register.dto';
import { AuthGuard } from '../../common/guards/auth-guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { RolesGuard } from '../../common/decorators/roles';
import { RoleGuard } from '../../common/guards/role-guard';

@ApiBearerAuth()
@Controller('students')
export class StudentsController {
    constructor(private readonly studentService: StudentsService){}

    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.teacher)
    @Post()
    createStudent(@Body() payload: CreateStudentDto){
        return this.studentService.createStudent(payload)
    }

}
