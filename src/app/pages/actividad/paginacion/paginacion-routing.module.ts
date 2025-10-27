import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaginacionPage } from './paginacion.page';

const routes: Routes = [
  {
    path: '',
    component: PaginacionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaginacionPageRoutingModule {}
