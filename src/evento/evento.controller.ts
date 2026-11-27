import { Controller, Get, Param } from '@nestjs/common';
import { EventoService } from './evento.service';

@Controller('evento')
export class EventoController {
  constructor(private readonly eventoService: EventoService) {}

  @Get()
  findAll() {
    return this.eventoService.findAll();
  }

  @Get('eventos-por-expositor')
  findByExpositor() {
    return this.eventoService.reporteExpositores();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventoService.findOne(id);
  }

}
