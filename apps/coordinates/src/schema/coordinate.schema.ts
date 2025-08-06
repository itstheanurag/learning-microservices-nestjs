import { ModelSchema } from '@core';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RiderCoordinatesDocument = HydratedDocument<RiderCoordinates>;

@Schema()
export class RiderCoordinates extends ModelSchema {
  @Prop({ required: true })
  latitude: number;

  @Prop({ required: true })
  longitude: number;

  @Prop({ required: true, unique: true })
  rider: string;

  @Prop({ required: true, default: Date.now })
  timestamp: Date;
}

export const RiderCoordinateSchema =
  SchemaFactory.createForClass(RiderCoordinates);
