import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevisedQuestionnaireComponent } from './revised-questionnaire.component';

describe('RevisedQuestionnaireComponent', () => {
  let component: RevisedQuestionnaireComponent;
  let fixture: ComponentFixture<RevisedQuestionnaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevisedQuestionnaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevisedQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
