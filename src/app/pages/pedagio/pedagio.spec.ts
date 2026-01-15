import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pedagio } from './pedagio';

describe('Pedagio', () => {
  let component: Pedagio;
  let fixture: ComponentFixture<Pedagio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pedagio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pedagio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
