import { TestBed } from '@angular/core/testing';

import { DaCollectionService } from './da-collection.service';

describe('DaCollectionService', () => {
  let service: DaCollectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DaCollectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
