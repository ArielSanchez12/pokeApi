import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginacionPage } from './paginacion.page';

describe('PaginacionPage', () => {
  let component: PaginacionPage;
  let fixture: ComponentFixture<PaginacionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
