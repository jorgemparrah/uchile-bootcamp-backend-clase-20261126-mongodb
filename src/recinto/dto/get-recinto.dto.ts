import { ApiProperty } from "@nestjs/swagger";

export class GetRecintoDto {

  @ApiProperty({ description: 'ID del recinto' })
  id: string;

  @ApiProperty({ description: 'Nombre del recinto' })
  nombre: string;

  @ApiProperty({ description: 'Dirección del recinto' })
  direccion: string;

  @ApiProperty({ description: 'Ciudad del recinto' })
  ciudad: string;

}
