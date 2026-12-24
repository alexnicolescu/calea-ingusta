import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { Preferences } from './application/preferences';

/** The rules are presented once, before the first game. */
const afterRules: CanActivateFn = () =>
  inject(Preferences).rulesSeen() || inject(Router).createUrlTree(['/reguli']);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canActivate: [afterRules],
    loadComponent: () => import('./ui/pages/home').then((m) => m.Home),
  },
  {
    path: 'reguli',
    loadComponent: () => import('./ui/pages/rules').then((m) => m.Rules),
  },
  {
    path: 'pion',
    loadComponent: () => import('./ui/pages/pawn-editor').then((m) => m.PawnEditor),
  },
  {
    path: 'camera/:code',
    loadComponent: () => import('./ui/pages/room').then((m) => m.Room),
  },
  {
    path: 'ecran/:code',
    loadComponent: () => import('./ui/pages/screen').then((m) => m.Screen),
  },
  { path: '**', redirectTo: '' },
];
