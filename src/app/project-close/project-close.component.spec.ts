import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectCloseComponent } from './project-close.component';

describe('ProjectCloseComponent', () => {
  let component: ProjectCloseComponent;
  let fixture: ComponentFixture<ProjectCloseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCloseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectCloseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
