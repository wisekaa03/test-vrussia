import type { Request as ExpressRequest } from 'express';
import { Body, Get, Logger, Post, Req } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

import {
  WalletRequest,
  WalletOperationsGetResponse,
  WalletResponse,
  WalletTopUpRequest,
  WalletTransferRequest,
  WalletWithdrawRequest,
} from '@api/dto';
import { ApiComplex } from '@api/decorators';
import { WalletService } from '@api/services/wallet.service';

@ApiComplex({ path: ['wallet'] })
export class WalletController {
  logger = new Logger(WalletController.name);

  constructor(private readonly walletService: WalletService) {}

  @Get()
  @ApiOperation({
    operationId: 'get-wallet',
    summary: 'Получение списка операций',
  })
  @ApiResponse({
    description: 'Успешный ответ',
    type: WalletOperationsGetResponse,
  })
  async getWallet(
    @Req() { user }: ExpressRequest,
    @Body() wallet: WalletRequest,
  ): Promise<WalletOperationsGetResponse> {
    return this.walletService.getOperations(user, wallet);
  }

  @Post()
  @ApiOperation({
    operationId: 'withdraw-wallet',
    summary: 'Снятие денег с кошелька',
  })
  @ApiResponse({
    description: 'Успешный ответ',
    type: WalletOperationsGetResponse,
  })
  async withdrawWallet(
    @Req() { user }: ExpressRequest,
    @Body() wallet: WalletWithdrawRequest,
  ): Promise<WalletResponse> {
    return this.walletService.withdrawWallet(user, wallet);
  }

  @Post()
  @ApiOperation({
    operationId: 'top-up-wallet',
    summary: 'Пополнение денег в кошельке',
  })
  @ApiResponse({
    description: 'Успешный ответ',
    type: WalletOperationsGetResponse,
  })
  async topUpWallet(@Req() { user }: ExpressRequest, @Body() wallet: WalletTopUpRequest): Promise<WalletResponse> {
    return this.walletService.topUpWallet(user, wallet);
  }

  @Post()
  @ApiOperation({
    operationId: 'transfer-wallet',
    summary: 'Перевести на другой кошелек',
  })
  @ApiResponse({
    description: 'Успешный ответ',
    type: WalletOperationsGetResponse,
  })
  async transferWallet(
    @Req() { user }: ExpressRequest,
    @Body() wallet: WalletTransferRequest,
  ): Promise<WalletResponse> {
    return this.walletService.transferWallet(user, wallet);
  }
}
