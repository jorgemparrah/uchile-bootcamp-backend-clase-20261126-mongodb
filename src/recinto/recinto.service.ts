import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateRecintoDto } from './dto/create-recinto.dto';
import { GetRecintoDto } from './dto/get-recinto.dto';
import { Recinto } from './entities/recinto.entity';
import { RecintoMapper } from './mapper/recinto.mapper';

@Injectable()
export class RecintoService {

  constructor(
    @InjectModel(Recinto.name)
    private readonly recintoModel: Model<Recinto>,
  ) { }

  async create(createRecintoDto: CreateRecintoDto): Promise<GetRecintoDto> {

    const entidadEncontrada: Recinto | null = await this.recintoModel.findOne({
      name: createRecintoDto.nombreRecinto
    });
    if (entidadEncontrada) {
      throw new ConflictException(`Recinto con nombre ${createRecintoDto.nombreRecinto} ya existe`);
    }

    const entidad: Recinto = RecintoMapper.toEntity(createRecintoDto);;

    const resultado: any = await this.recintoModel.insertOne(entidad);

    return resultado;// RecintoMapper.toDtoResponse(entidadGuardada);
  }

}
