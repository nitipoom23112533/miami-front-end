import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PilotQuestionnaireComponent } from './pilot-questionnaire.component';

describe('PilotQuestionnaireComponent', () => {
  let component: PilotQuestionnaireComponent;
  let fixture: ComponentFixture<PilotQuestionnaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PilotQuestionnaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PilotQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
