import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeTrainingComponent } from './de-training.component';

describe('DeTrainingComponent', () => {
  let component: DeTrainingComponent;
  let fixture: ComponentFixture<DeTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeTrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
