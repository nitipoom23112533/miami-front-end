import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectReviewEditComponent } from './project-review-edit.component';

describe('ProjectReviewEditComponent', () => {
  let component: ProjectReviewEditComponent;
  let fixture: ComponentFixture<ProjectReviewEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectReviewEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectReviewEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
