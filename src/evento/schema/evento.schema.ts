import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Recinto, RecintoSchema } from "../../recinto/entities/recinto.entity";
import { HydratedDocument, Types } from "mongoose";


@Schema({ collection: 'events' })
export class Evento {

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  capacity: number;

  @Prop({ required: true })
  registered: number; 

  @Prop({ required: true })
  active: boolean;

  @Prop({ required: true, schema: { topic: { type: String, required: true }, name: { type: String, required: true } } })
  speakers: any[];

  @Prop({ type: RecintoSchema })
  venue: Recinto;

  @Prop({ type: Types.ObjectId, ref: Recinto.name })
  venueId: Types.ObjectId;

}

export type EventoDocument = HydratedDocument<Evento>;
export const EventoSchema = SchemaFactory.createForClass(Evento);