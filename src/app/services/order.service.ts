import { Injectable, inject } from "@angular/core";

import { BehaviorSubject, Observable } from "rxjs";
import { CartItem, CustomerInfo, Order } from "../models/product";

@Injectable({ providedIn: "root" })
export class OrderService {
  private readonly storageKey = "glowPerfumesOrders";
  private readonly ordersSubject = new BehaviorSubject<Order[]>(
    this.readOrders(),
  );

  readonly orders$: Observable<Order[]> = this.ordersSubject.asObservable();

  async createOrder(
    customer: CustomerInfo,
    items: CartItem[],
    total: number,
    client: { uid: string; email: string | null },
  ): Promise<Order> {
    const order: Order = {
      id: `order-${Date.now()}`,
      customer: { ...customer },
      client,
      total,
      status: "nouvelle",
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        brand: item.product.brand,
        price: item.product.price,
        quantity: item.quantity,
      })),
    };

    this.ordersSubject.next([order, ...this.ordersSubject.value]);
    this.saveOrders();

    return order;
  }

  updateStatus(orderId: string, status: string): void {
    this.ordersSubject.next(
      this.ordersSubject.value.map((order) =>
        order.id === orderId ? { ...order, status } : order,
      ),
    );
    this.saveOrders();
  }

  private readOrders(): Order[] {
    const saved = sessionStorage.getItem(this.storageKey);

    if (!saved) {
      return [];
    }

    try {
      return JSON.parse(saved) as Order[];
    } catch {
      sessionStorage.removeItem(this.storageKey);
      return [];
    }
  }

  private saveOrders(): void {
    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(this.ordersSubject.value),
    );
  }
}
