import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQaqcQuestionComponent } from './edit-qaqc-question.component';

describe('EditQaqcQuestionComponent', () => {
  let component: EditQaqcQuestionComponent;
  let fixture: ComponentFixture<EditQaqcQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQaqcQuestionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQaqcQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
