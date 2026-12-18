import { Injectable, computed, signal } from "@angular/core";
import { CartItem, Product } from "../models/product";

@Injectable({ providedIn: "root" })
export class CartService {
  private readonly itemsSignal = signal<CartItem[]>([]);

  readonly items = this.itemsSignal.asReadonly();
  readonly count = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0),
  );
  readonly subtotal = computed(() =>
    this.items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  );

  add(product: Product): void {
    if (product.stock < 1) return;
    this.itemsSignal.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);

      if (existing) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.stock, item.quantity + 1) }
            : item,
        );
      }

      return [...items, { product, quantity: 1 }];
    });
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }

    this.itemsSignal.update((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.product.stock, quantity) }
          : item,
      ),
    );
  }

  remove(productId: string): void {
    this.itemsSignal.update((items) =>
      items.filter((item) => item.product.id !== productId),
    );
  }

  clear(): void {
    this.itemsSignal.set([]);
  }
}
