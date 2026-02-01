import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MarketplaceItem } from './entities/marketplace.entity';

@Injectable()
export class MarketplaceService {
  constructor(
    @InjectRepository(MarketplaceItem)
    private repo: Repository<MarketplaceItem>,
  ) {}

  create(createMarketplaceDto: any) {
    return this.repo.save(createMarketplaceDto);
  }

  findAll() {
    return this.repo.find({ relations: ['provider'] });
  }

  findByProvider(providerId: string) {
    return this.repo.find({ 
      where: { provider: { id: providerId } },
      relations: ['provider']
    });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['provider'] });
  }

  update(id: string, updateMarketplaceDto: any) {
    return this.repo.update(id, updateMarketplaceDto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
