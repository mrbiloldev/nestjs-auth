import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, CreateUserDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Get("users")
    getAll(){
        return this.authService.getAll()
    }

    @Post("register")
    register(@Body() payload: CreateUserDto){
        return this.authService.register(payload)
    }   

    @Post("login")
    login(@Body() payload: LoginDto){
        return this.authService.login(payload)
    }

}
