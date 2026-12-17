import { Routes } from '@angular/router';

import { View } from './animal-profiles/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'animal-profiles/view/5c927213-61e2-48cb-8cec-ba9ca18cecfa',
  },
  {
    path: 'animal-profiles/view/:id',
    component: View,
  },
];
