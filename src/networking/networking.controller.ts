import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { NetworkingService } from './networking.service';

@Controller('networking')
export class NetworkingController {
  constructor(private readonly networkingService: NetworkingService) {}

  @Post()
  create(@Body() createNetworkingDto: any) {
    return this.networkingService.create(createNetworkingDto);
  }

  @Get()
  findAll() {
    return this.networkingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.networkingService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNetworkingDto: any) {
    return this.networkingService.update(id, updateNetworkingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.networkingService.remove(id);
  }
}
