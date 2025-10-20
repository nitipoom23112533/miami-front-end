import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelOtComponent } from './cancel-ot.component';

describe('CancelOtComponent', () => {
  let component: CancelOtComponent;
  let fixture: ComponentFixture<CancelOtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelOtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelOtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
