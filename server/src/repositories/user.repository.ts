import { ILike } from 'typeorm';
import { dataSource } from '../data-source';
import { User } from '../entities/user.entity';

export const userRepository = dataSource.getRepository(User).extend({
  findByName(name: string) {
    return this.findOneBy({ fullname: ILike(name) });
  },
});
