import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QaqcTrainingComponent } from './qaqc-training.component';

describe('QaqcTrainingComponent', () => {
  let component: QaqcTrainingComponent;
  let fixture: ComponentFixture<QaqcTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QaqcTrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QaqcTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
