import type { Request as ExpressRequest } from 'express';
import { Body, Get, Logger, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { LoginRequest, AuthResponse, User } from '@api/dto';
import { ApiComplex } from '@api/decorators/api-complex.decorator';
import { JwtAuthGuard } from '@api/guards/jwt-auth.guard';
import { AuthService } from '@api/auth/auth.service';

@ApiComplex({ path: ['auth'] })
export class AuthController {
  logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    operationId: 'auth-get',
    summary: 'Проверяет, авторизован ли пользователь и выдает о пользователе полную информацию',
  })
  @ApiResponse({
    description: 'Успешный ответ',
    type: User,
  })
  async authorization(@Req() { user }: ExpressRequest): Promise<User> {
    return user;
  }

  @Post('login')
  @ApiOperation({
    operationId: 'auth-login',
    summary: 'Авторизация пользователя',
  })
  @ApiResponse({
    description: 'Успешный ответ',
    type: AuthResponse,
  })
  async login(@Body() { name, password }: LoginRequest): Promise<AuthResponse> {
    return this.authService.login(name, password);
  }
}
