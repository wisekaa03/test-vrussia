import { Module, Global } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';
import { AuthModule } from '../auth/auth.module';
import { AuthController } from './auth.controller';
import { ServicesModule } from '../services/services.module';

@Global()
@Module({
  imports: [DatabaseModule, AuthModule, ServicesModule],
  controllers: [AuthController],
})
export class ControllersModule {}
