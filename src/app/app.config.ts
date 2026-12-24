import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { FirebaseStore } from './infrastructure/firebase-store';
import { LocalStore } from './infrastructure/local-store';
import { RealtimeStore } from './infrastructure/realtime-store';

const isFirebaseConfigured = environment.firebase.databaseURL !== '';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: RealtimeStore, useClass: isFirebaseConfigured ? FirebaseStore : LocalStore },
  ],
};
