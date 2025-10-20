import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDeQuestionComponent } from './edit-de-question.component';

describe('EditDeQuestionComponent', () => {
  let component: EditDeQuestionComponent;
  let fixture: ComponentFixture<EditDeQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDeQuestionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDeQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
