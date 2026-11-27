import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Recinto, RecintoSchema } from './entities/recinto.entity';
import { RecintoController } from './recinto.controller';
import { RecintoService } from './recinto.service';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Recinto.name,
      schema: RecintoSchema
    }])
  ],
  controllers: [RecintoController],
  providers: [RecintoService],
})
export class RecintoModule {}
