import { ApiProperty } from "@nestjs/swagger";
import { MaxLength } from "class-validator";

export class CreateRecintoDto {

  @ApiProperty({ description: 'Nombre del recinto', example: 'Estadio Nacional' })
  @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres' })
  nombreRecinto: string;

  @ApiProperty({ description: 'Dirección del recinto', example: 'Av. Grecia 2001, Santiago' })
  @MaxLength(300, { message: 'La dirección no puede tener más de 300 caracteres' })
  direccionRecinto: string;

  @ApiProperty({ description: 'Ciudad del recinto', example: 'Santiago' })
  @MaxLength(100, { message: 'La ciudad no puede tener más de 100 caracteres' })
  ciudad: string;
}
