import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ActividadPage } from './actividad.page';

const routes: Routes = [
  {
    path: '',
    component: ActividadPage,
    children: [
      {
        path: 'buscar',
        loadChildren: () => import('./buscar/buscar.module').then(m => m.BuscarPageModule)
      },
      {
        path: 'paginacion',
        loadChildren: () => import('./paginacion/paginacion.module').then(m => m.PaginacionPageModule)
      },
      {
        path: '',
        redirectTo: 'buscar',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ActividadPageRoutingModule {}