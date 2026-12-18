import { CurrencyPipe } from "@angular/common";
import { Component, computed, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { Product } from "../../models/product";
import { CartService } from "../../services/cart.service";
import { ProductService } from "../../services/product.service";
@Component({
  selector: "app-product-list",
  imports: [CurrencyPipe],
  templateUrl: "./product-list.html",
  styleUrls: ["./product-list.css"],
})
export class ProductList {
  private cart = inject(CartService);
  products = toSignal(inject(ProductService).products$, { initialValue: [] });
  query = signal("");
  filtered = computed(() => {
    const norm = (s: string) =>
      s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    return this.products().filter((p) =>
      norm([p.name, p.brand, p.notes].join(" ")).includes(
        norm(this.query().trim()),
      ),
    );
  });
  remaining(p: Product) {
    return (
      p.stock -
      (this.cart.items().find((x) => x.product.id === p.id)?.quantity ?? 0)
    );
  }
  addToCart(p: Product) {
    this.cart.add(p);
  }
  useFallbackImage(e: Event) {
    const img = e.target as HTMLImageElement;
    if (!img.src.endsWith("/0.jpg")) img.src = "0.jpg";
  }
}
