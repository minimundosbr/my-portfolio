import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: $localize`:@@meta.title:Victor Fogaça · Full-stack developer`,
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
];
