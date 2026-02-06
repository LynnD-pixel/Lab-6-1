import { Product } from "./Product.js";

export class DigitalProduct extends Product {
  private fileSizeMB: number;

  constructor(sku: string, name: string, price: number, fileSizeMB: number) {
    super(sku, name, price);
    this.fileSizeMB = fileSizeMB;
  }

  get formattedFileSize(): string {
    return `${this.fileSizeMB} MB`;
  }

  getPriceWithTax(): number {
    return this.price;
  }

  displayDetails(): string {
    return `${super.displayDetails()}, File Size: ${this.formattedFileSize}`;
  }
}