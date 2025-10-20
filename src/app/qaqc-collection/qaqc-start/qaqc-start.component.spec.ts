import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QaqcStartComponent } from './qaqc-start.component';

describe('QaqcStartComponent', () => {
  let component: QaqcStartComponent;
  let fixture: ComponentFixture<QaqcStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QaqcStartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QaqcStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
