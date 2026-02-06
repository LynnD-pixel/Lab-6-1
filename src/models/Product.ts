export abstract class Product {
  // protected instead of fully public
  protected sku: string;
  protected name: string;
  protected price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }

  getSku(): string {
    return this.sku;
  }

  getName(): string {
    return this.name;
  }

  getPrice(): number {
    return this.price;
  }
  
  displayDetails(): string {
    return `SKU: ${this.sku}, Name: ${this.name}, Base Price: $${this.price.toFixed(2)}`;
  }

  abstract getPriceWithTax(): number;
}