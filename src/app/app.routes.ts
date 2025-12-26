import { Routes } from '@angular/router';
import {Inicio} from './components/data/inicio/inicio';
import {List} from './components/data/list/list';
import {Detail} from './components/data/detail/detail';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    component: Inicio
  },
  {
    path: 'category/:category',
    component: List
  },
  {
    path: 'detail/:id',
    component: Detail
  },
];
