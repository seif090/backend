import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MarketplaceService } from './marketplace.service';

@Controller('marketplace')
export class MarketplaceController {
  constructor(private readonly marketplaceService: MarketplaceService) {}

  @Post()
  create(@Body() createMarketplaceDto: any) {
    return this.marketplaceService.create(createMarketplaceDto);
  }

  @Get()
  findAll() {
    return this.marketplaceService.findAll();
  }

  @Get('provider/:id')
  findByProvider(@Param('id') id: string) {
    return this.marketplaceService.findByProvider(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.marketplaceService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMarketplaceDto: any) {
    return this.marketplaceService.update(id, updateMarketplaceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.marketplaceService.remove(id);
  }
}
