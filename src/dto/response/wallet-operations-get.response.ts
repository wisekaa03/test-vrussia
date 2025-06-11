import { ApiProperty } from '@nestjs/swagger';

import { WalletResponse } from './wallet.response';

export class WalletOperationsGetResponse {
  @ApiProperty({
    description: 'Операции с кошельком',
    type: WalletResponse,
    isArray: true,
  })
  data!: WalletResponse[];
}
