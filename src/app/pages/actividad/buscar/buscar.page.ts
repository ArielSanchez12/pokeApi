import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.page.html',
  styleUrls: ['./buscar.page.scss'],
  standalone: false,
})
export class BuscarPage {
  nombre: string = '';
  pokemon: any = null;
  mostrarDetalles = false;
  error: string = '';

  constructor(private http: HttpClient) {}

  buscarPokemon() {
    this.error = '';
    this.mostrarDetalles = false;
    if (this.nombre.trim().length === 0) {
      this.pokemon = null;
      return;
    }
    this.http.get(`https://pokeapi.co/api/v2/pokemon/${this.nombre.toLowerCase()}`)
      .subscribe({
        next: (data) => this.pokemon = data,
        error: () => {
          this.pokemon = null;
          this.error = 'Pokémon no encontrado';
        }
      });
  }
}