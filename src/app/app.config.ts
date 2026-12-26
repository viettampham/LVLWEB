import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import {
  provideNzI18n,
  vi_VN,
  NZ_DATE_LOCALE
} from 'ng-zorro-antd/i18n';

import { registerLocaleData } from '@angular/common';
import vi from '@angular/common/locales/vi';

import { vi as viDateFns } from 'date-fns/locale';
import { provideNzDateFnsAdapter } from 'ng-zorro-antd/core/time';

registerLocaleData(vi);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    // Ngôn ngữ NG-ZORRO
    provideNzI18n(vi_VN),

    // Ngôn ngữ Angular
    { provide: LOCALE_ID, useValue: 'vi-VN' },

    // Ngôn ngữ date-fns
    { provide: NZ_DATE_LOCALE, useValue: viDateFns },

    // Date adapter
    provideNzDateFnsAdapter(),
  ],
};