import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/bdc7febe-cb3d-4e52-85ef-f6c2a74120f2',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];
