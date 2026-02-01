import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Connection } from './entities/networking.entity';

@Injectable()
export class NetworkingService {
  constructor(
    @InjectRepository(Connection) private repo: Repository<Connection>,
  ) {}

  create(createNetworkingDto: any) {
    return this.repo.save(createNetworkingDto);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: string) {
    return this.repo.findOneBy({ id });
  }

  update(id: string, updateNetworkingDto: any) {
    return this.repo.update(id, updateNetworkingDto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
