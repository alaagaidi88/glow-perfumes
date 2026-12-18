import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CartService } from "../../services/cart.service";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./navbar.html",
  styleUrls: ["./navbar.css"],
})
export class Navbar {
  readonly cart = inject(CartService);
}

