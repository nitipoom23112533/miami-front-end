import { TestBed } from '@angular/core/testing';

import { DeCollectionService } from './de-collection.service';

describe('DeCollectionService', () => {
  let service: DeCollectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeCollectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
