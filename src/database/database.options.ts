import { resolve as pathResolve } from 'node:path';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { TypeOrmOptionsFactory, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';

@Injectable()
export class TypeOrmOptionsClass implements TypeOrmOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const logLevel = this.configService.get<string>('LOG_LEVEL');
    return {
      type: this.configService.getOrThrow<any>('DB_TYPE'),
      host: this.configService.getOrThrow('DB_HOST'),
      port: parseInt(this.configService.getOrThrow('DB_PORT'), 10),
      username: this.configService.getOrThrow('DB_USERNAME'),
      password: this.configService.getOrThrow<string>('DB_PASSWORD'),
      database: this.configService.getOrThrow<string>('DB_DATABASE'),
      ssl: this.configService.getOrThrow('DB_SSL') === 'true',
      nativeDriver: true,
      logging: !!logLevel,
      logger: logLevel ? 'advanced-console' : undefined,
      synchronize: true,
      entities: [UserEntity],
      migrations: [`${pathResolve(__dirname, '..')}/migrations/*.{ts,js}`],
      migrationsRun: false,
      autoLoadEntities: true,
    };
  }
}
