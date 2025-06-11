import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNumber } from 'class-validator';

export class WalletWithdrawRequest {
  @ApiProperty({
    example: 100,
    description: 'Снятие денег с кошелька',
    type: 'number',
  })
  @IsDefined()
  @IsNumber()
  sum!: number;
}
