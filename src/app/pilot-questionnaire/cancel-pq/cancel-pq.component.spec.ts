import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelPqComponent } from './cancel-pq.component';

describe('CancelPqComponent', () => {
  let component: CancelPqComponent;
  let fixture: ComponentFixture<CancelPqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelPqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelPqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
