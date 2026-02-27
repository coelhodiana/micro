import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bens } from './bens';

describe('Bens', () => {
  let component: Bens;
  let fixture: ComponentFixture<Bens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bens]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bens);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
