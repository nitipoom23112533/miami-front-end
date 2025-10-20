import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionnaireSignOffComponent } from './questionnaire-sign-off.component';

describe('QuestionnaireSignOffComponent', () => {
  let component: QuestionnaireSignOffComponent;
  let fixture: ComponentFixture<QuestionnaireSignOffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionnaireSignOffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestionnaireSignOffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
