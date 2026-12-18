import { Injectable, inject } from "@angular/core";

import { BehaviorSubject, Observable } from "rxjs";
import { demoProducts } from "../data/demo-products";
import { NewProduct, Product } from "../models/product";

@Injectable({ providedIn: "root" })
export class ProductService {
  private readonly storageKey = "glowPerfumesProducts";
  private readonly productsSubject = new BehaviorSubject<Product[]>(
    this.readProducts(),
  );

  readonly products$: Observable<Product[]> =
    this.productsSubject.asObservable();

  async addProduct(product: NewProduct): Promise<Product> {
    const newProduct: Product = {
      ...product,
      id: `local-${Date.now()}`,
    };

    this.productsSubject.next([newProduct, ...this.productsSubject.value]);
    this.saveProducts();

    return newProduct;
  }

  canFulfil(id: string, quantity: number): boolean {
    return this.productsSubject.value.some(
      (p) => p.id === id && p.stock >= quantity,
    );
  }

  reserve(lines: { product: Product; quantity: number }[]): void {
    if (!lines.every((line) => this.canFulfil(line.product.id, line.quantity)))
      throw new Error("Stock");
    this.productsSubject.next(
      this.productsSubject.value.map((p) => ({
        ...p,
        stock:
          p.stock - (lines.find((l) => l.product.id === p.id)?.quantity ?? 0),
      })),
    );
    this.saveProducts();
  }

  deleteProduct(productId: string): void {
    this.productsSubject.next(
      this.productsSubject.value.filter((product) => product.id !== productId),
    );
    this.saveProducts();
  }

  updateStock(productId: string, stock: number): void {
    this.productsSubject.next(
      this.productsSubject.value.map((product) =>
        product.id === productId
          ? { ...product, stock: Math.max(0, Math.floor(stock) || 0) }
          : product,
      ),
    );
    this.saveProducts();
  }

  private readProducts(): Product[] {
    const saved = sessionStorage.getItem(this.storageKey);

    if (!saved) {
      return demoProducts;
    }

    try {
      return JSON.parse(saved) as Product[];
    } catch {
      sessionStorage.removeItem(this.storageKey);
      return demoProducts;
    }
  }

  private saveProducts(): void {
    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(this.productsSubject.value),
    );
  }
}
