import { Routes } from "@angular/router";
import { AdminDashboardComponent } from "./components/admin-dashboard/admin-dashboard";
import { CartComponent } from "./components/cart/cart";

import { ProductList } from "./components/product-list/product-list";

export const routes: Routes = [
  { path: "", component: ProductList },
  { path: "panier", component: CartComponent },

  { path: "admin", component: AdminDashboardComponent },
  { path: "**", redirectTo: "" },
];
