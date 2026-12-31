import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/96f4ec46-ec46-4c9b-bb55-76411f10d862',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];
