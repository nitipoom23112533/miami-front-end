import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectReviewCancelComponent } from './project-review-cancel.component';

describe('ProjectReviewCancelComponent', () => {
  let component: ProjectReviewCancelComponent;
  let fixture: ComponentFixture<ProjectReviewCancelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectReviewCancelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectReviewCancelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
