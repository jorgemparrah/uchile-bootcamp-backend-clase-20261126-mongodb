import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Evento, EventoDocument } from './schema/evento.schema';

@Injectable()
export class EventoService {

  constructor(
    @InjectModel(Evento.name)
    private readonly eventoModel: Model<Evento>,
  ) {}

  async findAll() {
    const entities = await this.eventoModel.find(
    /*
      {
    capacity: {
      $in: [
        50,
        20,
        100
      ]
    },
    active: true,
    'venue.city': {
      $in: [
        'Antofagasta',
        'Temuco'
      ]
    },
    'speakers.topic': 'SQL'
  }
    */
    ).populate('venueId').exec();

    /*
    console.log(entities[0]);
    const lista = entities.map(entity => {
      const dto = new GetEventoConRecintoDto();
      dto.id = entity.id;
      dto.nombre = entity.nombre;
      dto.fecha = entity.fecha;
      dto.recintoDireccion = entity.recinto.direccion;
      return dto;
    });
    */
    return entities;
  }

  async findOne(id: string) {
    // Obtener ObjectID
    const entity : EventoDocument | null = await this.eventoModel.findOne({ _id: id }).exec();
    if (!entity) {
      throw new NotFoundException(`Evento with id ${id} not found`);
    }
    entity.capacity = 500;
    await entity.save();
    return entity;
  }

  reporteExpositores() {
    const resultado = this.eventoModel.aggregate(
      [
  {
    $unwind: "$speakers"
  },
  {
    $group: {
      _id: "$speakers.name",
      total: {
        $sum: 1
      },
      eventos: {
        $push: {
          name: "$name",
          city: "$venue.city",
          date: "$date"
        }
      }
    }
  }
]
    ).exec();

    return resultado;
  }
}
