import { TestBed } from '@angular/core/testing';

import { QualidadeStore } from './qualidade';

describe('QualidadeStore', () => {
  let service: QualidadeStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QualidadeStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
