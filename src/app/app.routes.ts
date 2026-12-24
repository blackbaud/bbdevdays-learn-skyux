import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/8f7f25fa-3aa3-4220-98b2-60547c786385',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];
