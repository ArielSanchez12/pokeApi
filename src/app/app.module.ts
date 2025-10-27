import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, HttpClientModule],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule {}


//Para subir los cambios debemos usar otra vez el 'inonic build --prod',
//para que se genere de nuevo la carpeta www con los cambios realizados 
//y luego 'firebase deploy' para subir los cambios a firebase hosting.
//Puede que a veces toque eliminar la carpeta www antes de hacer el build, 
//para evitar que queden archivos antiguos que ya no se usan o queden en el cache del navagador