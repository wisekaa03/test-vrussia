import { createHmac } from 'crypto';
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneOptions, Repository, type DeepPartial } from 'typeorm';

import { UserEntity } from '@api/database/user.entity';
import { LoginRequest } from '@api/dto';

@Injectable()
export class UserService {
  private logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(UserEntity)
    public readonly userRepository: Repository<UserEntity>,
  ) {}

  async findOne(options: FindOneOptions<UserEntity>) {
    return this.userRepository.findOne(options);
  }

  async findById(id: string) {
    return this.userRepository.findOneBy({
      id,
    });
  }

  /**
   * Заводит нового пользователя
   * @async
   * @param {LoginRequest} create
   * @returns {UserEntity} Пользователь
   */
  async register(create: LoginRequest): Promise<UserEntity> {
    const { name, password } = create;

    const userPartial: DeepPartial<UserEntity> = {
      name,
      password: createHmac('sha256', password.normalize()).digest('hex'),
    };

    /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
    const { password: _, ...user } = await this.userRepository.save(this.userRepository.create(userPartial));
    return user;
  }
}
