import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductsDocument = HydratedDocument<Product>;

@Schema({
  timestamps: true,
  optimisticConcurrency: true,
  strict: true,
  strictQuery: true,
  toJSON: {
    virtuals: true,
  },
  toObject: {
    virtuals: true,
  },
})
export class Product {
  @Prop({ required: true })
  productName!: string;

  @Prop({ required: true })
  productDescription!: string;

  @Prop({ required: true })
  productPrice!: number;
}

export const ProductsSchema = SchemaFactory.createForClass(Product);
