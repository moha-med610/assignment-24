import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  productName!: string;

  @IsString()
  @IsNotEmpty()
  productDescription!: string;

  @IsNumber()
  @IsNotEmpty()
  productPrice!: string;
}

export class UpdateProductDto {
  @IsString()
  @IsOptional()
  productName!: string;

  @IsString()
  @IsOptional()
  productDescription!: string;

  @IsNumber()
  @IsOptional()
  productPrice!: string;
}
