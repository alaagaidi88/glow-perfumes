import { Component, computed, signal, inject } from "@angular/core";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ProductService } from "../../services/product.service";
import { toSignal } from "@angular/core/rxjs-interop";
import { NewProduct } from "../../models/product";

import { Router } from "@angular/router";
import { OrderService } from "../../services/order.service";

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  templateUrl: "./admin-dashboard.html",
  styleUrls: ["./admin-dashboard.css"],
})
export class AdminDashboardComponent {
  private readonly productService = inject(ProductService);
  private readonly orderService = inject(OrderService);

  private readonly router = inject(Router);

  readonly products = toSignal(this.productService.products$, {
    initialValue: [],
  });
  readonly orders = toSignal(this.orderService.orders$, { initialValue: [] });
  readonly totalProducts = computed(() => this.products().length);
  readonly totalStock = computed(() =>
    this.products().reduce((sum, product) => sum + product.stock, 0),
  );
  readonly inventoryValue = computed(() =>
    this.products().reduce(
      (sum, product) => sum + product.price * product.stock,
      0,
    ),
  );
  readonly totalOrders = computed(() => this.orders().length);
  readonly isSaving = signal(false);
  readonly status = signal("");

  readonly product: NewProduct = this.emptyProduct();

  async addProduct(): Promise<void> {
    this.isSaving.set(true);
    this.status.set("");

    try {
      await this.productService.addProduct({
        ...this.product,
        price: Number(this.product.price),
        stock: Number(this.product.stock),
      });
      Object.assign(this.product, this.emptyProduct());
      this.status.set("Parfum ajouté avec succès.");
    } catch {
      this.status.set("Impossible d ajouter le parfum.");
    } finally {
      this.isSaving.set(false);
    }
  }

  deleteProduct(productId: string): void {
    this.productService.deleteProduct(productId);
  }

  updateStock(productId: string, stock: string): void {
    this.productService.updateStock(productId, Number(stock));
  }

  updateOrderStatus(orderId: string, status: string): void {
    this.orderService.updateStatus(orderId, status);
  }

  private emptyProduct(): NewProduct {
    return {
      name: "",
      brand: "",
      description: "",
      notes: "",
      price: 0,
      imageUrl: "",
      stock: 1,
      isNew: true,
    };
  }
}
