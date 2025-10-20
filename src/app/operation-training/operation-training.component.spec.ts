import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperationTrainingComponent } from './operation-training.component';

describe('OperationTrainingComponent', () => {
  let component: OperationTrainingComponent;
  let fixture: ComponentFixture<OperationTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperationTrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperationTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
