import { forwardRef, Module } from '@nestjs/common';

import { DatabaseModule } from '@api/database/database.module';
import { AuthModule } from '@api/auth/auth.module';
import { UserService } from './user.service';
import { WalletService } from './wallet.service';

@Module({
  imports: [DatabaseModule, forwardRef(() => AuthModule)],
  providers: [UserService, WalletService],
  exports: [UserService, WalletService],
})
export class ServicesModule {}
