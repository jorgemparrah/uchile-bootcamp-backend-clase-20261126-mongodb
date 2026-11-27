import { CreateRecintoDto } from "../dto/create-recinto.dto";
import { GetRecintoDto } from "../dto/get-recinto.dto";
import { Recinto, RecintoDocument } from "../entities/recinto.entity";

export class RecintoMapper {

  static toDtoResponse(entity: RecintoDocument) : GetRecintoDto {
    const dto = new GetRecintoDto();
    dto.id = entity._id.toString();
    dto.nombre = entity.name;
    dto.direccion = entity.address;
    dto.ciudad = entity.city;
    return dto;
  }

  static toEntity(dto: CreateRecintoDto): Recinto {
    const entity = new Recinto();
    entity.name = dto.nombreRecinto;
    entity.address = dto.direccionRecinto;
    entity.city = dto.ciudad;
    return entity;
  }

}