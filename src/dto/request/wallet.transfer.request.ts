import { IsDefined, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class WalletTransferRequest {
  @ApiProperty({
    description: 'Кому отправлять деньги',
    type: 'string',
    format: 'uuid',
  })
  @IsDefined()
  @IsString()
  transferUserId!: string;

  @ApiProperty({
    example: 100,
    description: 'Перевод денег',
    type: 'number',
  })
  @IsDefined()
  @IsNumber()
  sum!: number;
}
