import { IsEnum, IsMobilePhone, IsNotEmpty, IsString, MinLength } from "class-validator"
import { Roles } from "../../../generated/prisma/enums"
import { ApiProperty, OmitType, PickType } from "@nestjs/swagger"

export class CreateUserDto {
    @ApiProperty({example: "Ali Valiyev"})
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    fullname: string

    @ApiProperty({example: "+998907727372"})
    @IsMobilePhone('uz-UZ')
    phone: string

    @ApiProperty({example: "123456"})
    @IsString()
    @MinLength(6)
    password: string
}

export class LoginDto extends PickType(CreateUserDto,['phone','password'] as const){}
export class CreateStudentDto extends CreateUserDto {}