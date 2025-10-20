import { TestBed } from '@angular/core/testing';

import { QaqcCollectionService } from './qaqc-collection.service';

describe('QaqcCollectionService', () => {
  let service: QaqcCollectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QaqcCollectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
