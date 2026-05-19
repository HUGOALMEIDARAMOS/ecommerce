import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { provideHotToastConfig } from '@ngxpert/hot-toast';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),
    provideHotToastConfig({style: {marginTop:'70px'}, stacking:'depth', duration: 1000 }),
    //ESSA CONFIGURAÇÃO É PARA O MATERIAL DESIGN, PARA QUE OS FORMULÁRIOS TENHAM UM PADRÃO DE APARÊNCIA, 
    // NO CASO O OUTLINE, E PARA QUE O RÓTULO FIQUE SEMPRE ACIMA DO CAMPO DE ENTRADA, MESMO QUANDO ELE ESTIVER VAZIO.
    {provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: {appearance: 'outline', subscriptSizing: 'dynamic', floatLabel: 'never'}}
  ],
};
