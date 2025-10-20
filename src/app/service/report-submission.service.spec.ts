import { TestBed } from '@angular/core/testing';

import { ReportSubmissionService } from './report-submission.service';

describe('ReportSubmissionService', () => {
  let service: ReportSubmissionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReportSubmissionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
