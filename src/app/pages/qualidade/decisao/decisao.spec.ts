import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Decisao } from './decisao';

describe('Decisao', () => {
  let component: Decisao;
  let fixture: ComponentFixture<Decisao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Decisao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Decisao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
