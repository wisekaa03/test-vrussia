import { UserEntity } from '@api/database/user.entity';

declare module 'express' {
  export interface Request {
    user: UserEntity;
  }
}
