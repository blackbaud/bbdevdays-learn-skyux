import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/b31d681a-cd30-4edf-981d-cb4a588855d9',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];
