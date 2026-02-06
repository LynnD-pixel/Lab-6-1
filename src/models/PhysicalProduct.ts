import { Product } from "./Product.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";

export class PhysicalProduct extends Product implements DiscountableProduct {
  private weightKg: number;
  private quantity: number;

  constructor(sku: string, name: string, price: number, weightKg: number, quantity: number = 1) {
    super(sku, name, price);
    this.weightKg = weightKg;
    this.quantity = quantity;
  }

  get formattedWeight(): string {
    return `${this.weightKg} kg`;
  }

  getQuantity(): number {
    return this.quantity;
  }
  getPriceWithTax(): number {
    const taxRate = 0.10;
    return this.price * (1 + taxRate);
  }

  //  DiscountableProduct
  applyDiscount(percent: number): void {
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) return;
    this.price = this.price * (1 - percent / 100);
  }

  // Bulk discount feature
  applyBulkDiscount(): void {
    const qualifies = this.quantity >= 10 || this.weightKg >= 5;
    if (qualifies) {
      this.applyDiscount(5);
    }
  }
  displayDetails(): string {
    return `${super.displayDetails()}, Weight: ${this.formattedWeight}, Qty: ${this.quantity}`;
  }
}