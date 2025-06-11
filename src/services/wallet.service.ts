import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, EntityManager, Repository } from 'typeorm';

import {
  WalletOperationsGetResponse,
  WalletRequest,
  WalletResponse,
  WalletTopUpRequest,
  WalletTransferRequest,
  WalletWithdrawRequest,
} from '@api/dto';
import { WalletTransaction } from '@api/enums';
import { UserEntity } from '@api/database/user.entity';
import { WalletEntity } from '@api/database/wallet.entity';
import { UserService } from './user.service';

@Injectable()
export class WalletService {
  private logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(UserEntity)
    public readonly userRepository: Repository<UserEntity>,
    @InjectRepository(WalletEntity)
    public readonly walletRepository: Repository<WalletEntity>,
    @InjectEntityManager()
    public readonly entityManager: EntityManager,
  ) {}

  async getOperations({ id: userId }: UserEntity, wallet: WalletRequest): Promise<WalletOperationsGetResponse> {
    return this.walletRepository
      .find({
        where: { ...wallet, userId },
        select: {
          id: true,
          type: true,
          description: true,
          sum: true,
          createdAt: true,
          updatedAt: true,
        },
      })
      .then((value) => ({ data: value }));
  }

  async withdrawWallet({ id: userId }: UserEntity, { sum }: WalletWithdrawRequest): Promise<WalletResponse> {
    return this.entityManager.transaction(async (tran) => {
      const beforeSum = (await tran.sum(WalletEntity, 'sum', { userId })) ?? 0;
      // проверяется наличие свободных средств
      if (sum > beforeSum) {
        throw new BadRequestException();
      }

      const update: DeepPartial<WalletEntity> = {
        type: WalletTransaction.CREDIT,
        description: 'Снятие денег с кошелька',
        sum: -sum,
        userId,
      };

      const { identifiers } = await tran.insert(WalletEntity, tran.create(WalletEntity, update));
      if (identifiers.length <= 0) {
        throw new BadRequestException();
      }

      return tran.sum(WalletEntity, 'sum', { userId }).then((sum) => ({ sum: sum ?? 0 }));
    });
  }

  async topUpWallet({ id: userId }: UserEntity, { sum }: WalletTopUpRequest): Promise<WalletResponse> {
    return this.entityManager.transaction(async (tran) => {
      const update: DeepPartial<WalletEntity> = {
        type: WalletTransaction.DEBIT,
        description: 'Пополнение денег на кошелек',
        sum,
        userId,
      };

      const { identifiers } = await tran.insert(WalletEntity, tran.create(WalletEntity, update));
      if (identifiers.length <= 0) {
        throw new BadRequestException();
      }

      return tran.sum(WalletEntity, 'sum', { userId }).then((sum) => ({ sum: sum ?? 0 }));
    });
  }

  async transferWallet(
    { id: userId }: UserEntity,
    { transferUserId, sum }: WalletTransferRequest,
  ): Promise<WalletResponse> {
    return this.entityManager.transaction(async (tran) => {
      const beforeSum = (await tran.sum(WalletEntity, 'sum', { userId })) ?? 0;
      // проверяется наличие свободных средств
      if (sum > beforeSum) {
        throw new BadRequestException();
      }

      const transferTo: DeepPartial<WalletEntity> = {
        type: WalletTransaction.DEBIT,
        description: 'Перевод денег с другого кошелька',
        sum,
        userId: transferUserId,
      };

      const transferFrom: DeepPartial<WalletEntity> = {
        type: WalletTransaction.CREDIT,
        description: 'Перевод денег на другой кошелек',
        sum: -sum,
        userId,
      };

      const [{ identifiers: idTransferTo }, { identifiers: idTransferFrom }] = await Promise.all([
        tran.insert(WalletEntity, tran.create(WalletEntity, transferTo)),
        tran.insert(WalletEntity, tran.create(WalletEntity, transferFrom)),
      ]);
      if (idTransferTo.length <= 0 || idTransferFrom.length <= 0) {
        throw new BadRequestException();
      }

      return tran.sum(WalletEntity, 'sum', { userId }).then((sum) => ({ sum: sum ?? 0 }));
    });
  }
}
