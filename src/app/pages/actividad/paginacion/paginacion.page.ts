import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-paginacion',
  templateUrl: './paginacion.page.html',
  styleUrls: ['./paginacion.page.scss'],
  standalone: false,
})
export class PaginacionPage implements OnInit {
  pokemones: any[] = [];
  offset = 0;
  limit = 10;
  total = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.cargarPokemones();
  }

  cargarPokemones() {
    this.http.get<any>(`https://pokeapi.co/api/v2/pokemon?limit=${this.limit}&offset=${this.offset}`)
      .subscribe(res => {
        this.total = res.count;
        this.pokemones = res.results.map((poke: any, i: number) => ({
          name: poke.name,
          img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${this.offset + i + 1}.png`
        }));
      });
  }

  siguiente() {
    if (this.offset + this.limit < this.total) {
      this.offset += this.limit;
      this.cargarPokemones();
    }
  }

  anterior() {
    if (this.offset - this.limit >= 0) {
      this.offset -= this.limit;
      this.cargarPokemones();
    }
  }
}