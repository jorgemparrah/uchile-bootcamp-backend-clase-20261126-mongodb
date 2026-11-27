import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

@Schema({ collection: 'venues' })
export class Recinto {

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  city: string;

}

export type RecintoDocument = HydratedDocument<Recinto>;
export const RecintoSchema = SchemaFactory.createForClass(Recinto);
