import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './schema/products.schema';
import { Model } from 'mongoose';
import { CreateProductDto, UpdateProductDto } from './dto/products.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private ProductModel: Model<Product>,
  ) {}

  async createProduct(product: CreateProductDto) {
    const newProduct = await this.ProductModel.create({
      productName: product.productName,
      productDescription: product.productDescription,
      productPrice: Number(product.productPrice),
    });

    return {
      msg: 'Product Created Successfully',
      data: newProduct,
    };
  }

  async getAllProducts() {
    const products = await this.ProductModel.find();
    return {
      msg: `Products Fetched Successfully`,
      data: products,
    };
  }

  async getProductById(productId: string) {
    const product = await this.ProductModel.findById(productId);

    if (!product) {
      throw new NotFoundException('Product Not Found');
    }

    return {
      msg: `Product With Id: ${product.id} Fetched Successfully`,
      data: product,
    };
  }

  async updateProduct(productId: string, product: UpdateProductDto) {
    const updateProduct = await this.ProductModel.findByIdAndUpdate(
      productId,
      {
        productName: product.productName,
        productDescription: product.productDescription,
        productPrice: product.productPrice,
      },
      {
        returnDocument: 'after',
      },
    );

    if (!product) {
      throw new NotFoundException('Product Not Found');
    }

    return {
      msg: `Product with Id: ${updateProduct?.id} Updated Successfully`,
      data: updateProduct,
    };
  }

  async deleteProduct(productId: string) {
    const product = await this.ProductModel.findByIdAndDelete(productId);

    if (!product) {
      throw new NotFoundException('Product Not Found');
    }

    return {
      msg: `Product with Id: ${product.id} Deleted Successfully`,
      data: {},
    };
  }
}
