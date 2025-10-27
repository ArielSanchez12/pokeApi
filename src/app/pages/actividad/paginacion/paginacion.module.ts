import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaginacionPageRoutingModule } from './paginacion-routing.module';

import { PaginacionPage } from './paginacion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginacionPageRoutingModule
  ],
  declarations: [PaginacionPage]
})
export class PaginacionPageModule {}
