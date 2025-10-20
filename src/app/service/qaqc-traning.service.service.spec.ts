import { TestBed } from '@angular/core/testing';

import { QaqcTraningServiceService } from './qaqc-traning.service.service';

describe('QaqcTraningServiceService', () => {
  let service: QaqcTraningServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QaqcTraningServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
