import { GetEventoDto } from "./dto/get-evento.dto";
import { Evento, EventoDocument } from "./schema/evento.schema";

export class EventoMapper {

  static toDtoResponse(entity: EventoDocument) : GetEventoDto {
    const dto = {
      id: entity._id.toString(),
      nombre: entity.name,
      fecha: entity.date,
      capacidad: entity.capacity,
      activo: entity.active,
      registrados: entity.registered,
      expositores: entity.speakers,
      nombreRecinto: entity.venue?.name,
      direccionRecinto: entity.venue?.address,
      ciudadRecinto: entity.venue?.city,
    } as GetEventoDto;
    return dto;
  }

  static toDtoResponseList(entities: EventoDocument[]): GetEventoDto[] {
    if (!entities) {
      return [];
    }
    return entities.map(entity => EventoMapper.toDtoResponse(entity));
  }
}