import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectReviewCreateComponent } from './project-review-create.component';

describe('ProjectReviewCreateComponent', () => {
  let component: ProjectReviewCreateComponent;
  let fixture: ComponentFixture<ProjectReviewCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectReviewCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectReviewCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
