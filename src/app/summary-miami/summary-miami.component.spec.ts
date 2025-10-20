import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryMiamiComponent } from './summary-miami.component';

describe('SummaryMiamiComponent', () => {
  let component: SummaryMiamiComponent;
  let fixture: ComponentFixture<SummaryMiamiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryMiamiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SummaryMiamiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
