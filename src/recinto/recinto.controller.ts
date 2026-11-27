import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateRecintoDto } from './dto/create-recinto.dto';
import { GetRecintoDto } from './dto/get-recinto.dto';
import { RecintoService } from './recinto.service';

@Controller('recinto')
export class RecintoController {
  constructor(private readonly recintoService: RecintoService) {}

  @ApiOperation({ summary: 'Crear un nuevo recinto' })
  @ApiBody({ type: CreateRecintoDto })
  @ApiResponse({ status: 201, description: 'Recinto creado', type: GetRecintoDto })
  @Post()
  create(@Body() createRecintoDto: CreateRecintoDto) : Promise<GetRecintoDto> {
    return this.recintoService.create(createRecintoDto);
  }

}
