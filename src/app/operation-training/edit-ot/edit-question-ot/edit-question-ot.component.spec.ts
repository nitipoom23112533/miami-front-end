import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditQuestionOtComponent } from './edit-question-ot.component';

describe('EditQuestionOtComponent', () => {
  let component: EditQuestionOtComponent;
  let fixture: ComponentFixture<EditQuestionOtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditQuestionOtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditQuestionOtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
