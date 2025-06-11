import { PickType } from '@nestjs/swagger';
import { WalletEntity } from '@api/database/wallet.entity';

export class WalletResponse extends PickType(WalletEntity, ['sum']) {}
