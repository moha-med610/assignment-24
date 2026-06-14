import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto } from './dto/products.dto';
import { ParseObjectIdPipe } from '@nestjs/mongoose';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async createProduct(@Body() data: CreateProductDto) {
    return this.productsService.createProduct(data);
  }

  @Get()
  async getAllProducts() {
    return this.productsService.getAllProducts();
  }

  @Get(':productId')
  async getProductById(
    @Param('productId', new ParseObjectIdPipe()) productId: string,
  ) {
    return this.productsService.getProductById(productId);
  }

  @Patch(':productId')
  async updateProduct(
    @Param('productId', new ParseObjectIdPipe()) productId: string,
    @Body() data: UpdateProductDto,
  ) {
    return this.productsService.updateProduct(productId, data);
  }

  @Delete(':productId')
  async deleteProduct(
    @Param('productId', new ParseObjectIdPipe()) productId: string,
  ) {
    return this.productsService.deleteProduct(productId);
  }
}
