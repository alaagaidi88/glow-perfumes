import { ApplicationConfig, LOCALE_ID } from "@angular/core";
import { registerLocaleData } from "@angular/common";
import localeFr from "@angular/common/locales/fr";
import { provideRouter, withHashLocation } from "@angular/router";

import { routes } from "./app.routes";

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation()),

    { provide: LOCALE_ID, useValue: "fr" },
  ],
};
