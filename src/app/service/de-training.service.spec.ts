import { TestBed } from '@angular/core/testing';

import { DeTrainingService } from './de-training.service';

describe('DeTrainingService', () => {
  let service: DeTrainingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeTrainingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
