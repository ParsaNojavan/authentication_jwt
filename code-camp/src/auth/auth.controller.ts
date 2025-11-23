import { Body, Controller, Post, Res, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDTO } from './Dto';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
async login(@Body() userDto: AuthDTO, @Res({ passthrough: true }) res: Response) {
  const user = await this.authService.validateUser(userDto.email, userDto.password);
  const token = await this.authService.signToken(user.id, user.email);


  res.cookie('access_token', token.access_token, {
    httpOnly: true,
    secure: false,
    maxAge: 15 * 60 * 1000, 
    sameSite: 'lax',
  });

  return { message: 'Login successful' };
}


  @Post('signup')
  async signup(@Body() userDto: AuthDTO, @Res({ passthrough: true }) res: Response) {
    const token = await this.authService.signup(userDto);

    res.cookie('access_token', token.access_token, {
      httpOnly: true,
      secure: false,
      maxAge: 15 * 60 * 1000,
      sameSite: 'lax',
    });

    return { message: 'Signup successful' };
  }
}
