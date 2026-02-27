import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exploracao } from './exploracao';

describe('Exploracao', () => {
  let component: Exploracao;
  let fixture: ComponentFixture<Exploracao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exploracao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Exploracao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
