import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNumber } from 'class-validator';

export class WalletTopUpRequest {
  @ApiProperty({
    example: 100,
    description: 'Пополнение денег на кошелек',
    type: 'number',
  })
  @IsDefined()
  @IsNumber()
  sum!: number;
}
