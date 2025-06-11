import { IsUUID, IsDateString, IsDefined, IsNotEmpty, IsNumberString, IsString, IsEnum } from 'class-validator';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

import { WalletTransaction } from '@api/enums/wallet-transaction.enum';
import { UserEntity } from './user.entity';

@Entity('wallet', { comment: 'Кошелек' })
export class WalletEntity {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({
    description: 'Идентификатор кошелька',
    format: 'uuid',
  })
  @IsUUID('all')
  id!: string;

  @Column({ type: 'varchar', default: '' })
  @ApiProperty({
    type: 'string',
    description: 'Описание транзакции',
  })
  @IsString()
  description!: string;

  @Column({
    type: 'enum',
    enum: WalletTransaction,
    default: WalletTransaction.DEBIT,
    comment: 'Тип транзакции',
  })
  @ApiProperty({
    enum: WalletTransaction,
    enumName: 'WalletTransactionType',
    description: 'Тип транзакции',
    example: WalletTransaction.DEBIT,
  })
  @IsEnum(WalletTransaction)
  type!: WalletTransaction;

  @Column({ type: 'numeric', precision: 18, scale: 2, default: 0 })
  @ApiProperty({
    description: 'Баланс',
    example: 100,
  })
  @IsDefined()
  @IsNotEmpty()
  @IsNumberString()
  sum!: number;

  @ManyToOne(() => UserEntity, (user) => user.id, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
    cascade: true,
    eager: false,
  })
  @JoinColumn()
  user!: UserEntity;

  @Column({ type: 'uuid' })
  @RelationId((wallet: WalletEntity) => wallet.user)
  @ApiProperty({
    type: 'string',
    format: 'uuid',
    description: 'Пользователь ID',
  })
  @IsUUID('all')
  userId!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  @ApiProperty({
    description: 'Время создания',
    example: '2021-01-01T00:00:00.000Z',
    type: 'string',
    format: 'date-time',
    required: false,
  })
  @IsDateString({ strict: false })
  createdAt?: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  @ApiProperty({
    description: 'Время изменения',
    example: '2021-01-01T00:00:00.000Z',
    type: 'string',
    format: 'date-time',
    required: false,
  })
  @IsDateString({ strict: false })
  updatedAt?: Date;
}
