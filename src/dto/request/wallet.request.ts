import { OmitType, PartialType } from '@nestjs/swagger';

import { WalletEntity } from '@api/database/wallet.entity';

export class WalletRequest extends PartialType(OmitType(WalletEntity, ['user', 'userId'])) {}
