import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QaqcCompletedComponent } from './qaqc-completed.component';

describe('QaqcCompletedComponent', () => {
  let component: QaqcCompletedComponent;
  let fixture: ComponentFixture<QaqcCompletedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QaqcCompletedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QaqcCompletedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
