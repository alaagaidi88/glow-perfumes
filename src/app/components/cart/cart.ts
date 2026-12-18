import { CurrencyPipe } from "@angular/common";
import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ProductService } from "../../services/product.service";
import { OrderService } from "../../services/order.service";
import { CartService } from "../../services/cart.service";
@Component({
  selector: "app-cart",
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: "./cart.html",
  styleUrls: ["./cart.css"],
})
export class CartComponent {
  readonly status = signal("");
  readonly isSaving = signal(false);

  constructor(
    readonly cart: CartService,
    private readonly inventory: ProductService,
    private readonly orderService: OrderService,
  ) {}

  async submitOrder(): Promise<void> {
    if (!this.cart.items().length) {
      return;
    }

    if (this.isSaving()) return;
    this.isSaving.set(true);
    this.status.set("");

    try {
      this.inventory.reserve(this.cart.items());
      const customer = {
        fullName: "Camille Démo",
        email: "demo@example.test",
        phone: "—",
        address: "Tunis",
      };
      await this.orderService.createOrder(
        customer,
        this.cart.items(),
        this.cart.subtotal(),
        { uid: "demo", email: customer.email },
      );
      this.cart.clear();
      this.status.set(
        "Commande simulée avec succès. Consultez la gestion pour suivre son statut.",
      );
    } catch {
      this.status.set(
        "Stock insuffisant. Retirez le produit et vérifiez sa disponibilité.",
      );
    } finally {
      this.isSaving.set(false);
    }
  }
}
