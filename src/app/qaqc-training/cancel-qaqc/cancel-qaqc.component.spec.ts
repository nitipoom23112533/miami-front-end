import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelQaqcComponent } from './cancel-qaqc.component';

describe('CancelQaqcComponent', () => {
  let component: CancelQaqcComponent;
  let fixture: ComponentFixture<CancelQaqcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelQaqcComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelQaqcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
