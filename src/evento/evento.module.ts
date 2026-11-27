import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EventoController } from './evento.controller';
import { EventoService } from './evento.service';
import { Evento, EventoSchema } from './schema/evento.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Evento.name,
      schema: EventoSchema
    }])
  ],
  controllers: [EventoController],
  providers: [EventoService],
})
export class EventoModule {}
